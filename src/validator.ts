
export type Result = {
  id: number
  value: string
  type: 'CIN' | 'LLPIN' | 'Unknown'
  valid: boolean
  error: string
  listing?: string
  state?: string
  year?: string
  companyType?: string
  industryCode?: string
}

export function validateIdentifier(
  value: string,
  id: number,
): Result {
  const input = value.trim().toUpperCase()

  const cinPattern =
    /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/

  const llpinPattern = /^[A-Z]{3}-[0-9]{4}$/

  // Validate CIN
  if (cinPattern.test(input)) {
    return {
      id,
      value: input,
      type: 'CIN',
      valid: true,
      error: '',
      listing: input[0] === 'L' ? 'Listed' : 'Unlisted',
      industryCode: input.slice(1, 6),
      state: input.slice(6, 8),
      year: input.slice(8, 12),
      companyType: input.slice(12, 15),
    }
  }

  // Validate LLPIN
  if (llpinPattern.test(input)) {
    return {
      id,
      value: input,
      type: 'LLPIN',
      valid: true,
      error: '',
    }
  }

  // Classify invalid identifiers
  let error = 'Invalid identifier format'

  if (!input) {
    error = 'Empty identifier'
  } else if (/^[LU]/.test(input) && input.length !== 21) {
    error = `Invalid CIN length: expected 21 characters, received ${input.length}`
  } else if (
    input.includes('-') ||
    /^[A-Z]{3}[0-9]{4}$/.test(input)
  ) {
    error = 'Invalid LLPIN format. Expected format: AAA-1234'
  } else if (input.length === 21) {
    error = 'Invalid CIN structure. Check the character positions.'
  }

  return {
    id,
    value: input || '(empty)',
    type: 'Unknown',
    valid: false,
    error,
  }
}
