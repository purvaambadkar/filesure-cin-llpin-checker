
import { describe, it, expect } from 'vitest'
import { validateIdentifier } from './validator'

describe('FileSure validator', () => {
  it('validates a CIN', () => {
    const result = validateIdentifier('L17110MH1973PLC019786', 1)
    expect(result.valid).toBe(true)
    expect(result.type).toBe('CIN')
    expect(result.state).toBe('MH')
    expect(result.year).toBe('1973')
  })

  it('validates an LLPIN format', () => {
    const result = validateIdentifier('AAA-1234', 2)
    expect(result.valid).toBe(true)
    expect(result.type).toBe('LLPIN')
  })

  it('rejects an invalid identifier', () => {
    const result = validateIdentifier('INVALID123', 3)
    expect(result.valid).toBe(false)
  })

  it('normalises lowercase CIN', () => {
    const result = validateIdentifier('l17110mh1973plc019786', 4)
    expect(result.value).toBe('L17110MH1973PLC019786')
    expect(result.valid).toBe(true)
  })

  it('rejects an incorrectly sized CIN', () => {
    const result = validateIdentifier('L17110MH1973PLC', 5)
    expect(result.valid).toBe(false)
    expect(result.error).toContain('Invalid CIN length')
  })

  it('rejects an incorrectly formatted LLPIN', () => {
    const result = validateIdentifier('ABC1234', 6)
    expect(result.valid).toBe(false)
  })
})
