
import { useState } from 'react'
import { 
  ShieldCheck,
  Search,
  Download,
  FileText,
  Building2,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from 'lucide-react'
import { validateIdentifier, type Result } from './validator'



function App() {
  const [input, setInput] = useState('')
  const [results, setResults] = useState<Result[]>([])
  const [hasValidated, setHasValidated] = useState(false)

  const handleValidate = () => {
    const lines = input
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)

    const checked = lines.map((line, index) =>
      validateIdentifier(line, index + 1),
    )

    setResults(checked)
    setHasValidated(true)
  }

  const handleReset = () => {
    setInput('')
    setResults([])
    setHasValidated(false)
  }

  const exportCSV = () => {
    const headers = [
      'Identifier',
      'Type',
      'Status',
      'Error',
      'Listing Status',
      'State Code',
      'Incorporation Year',
      'Company Type',
      'Industry Code',
    ]

    const safeCell = (value: string | undefined) => {
      let text = value ?? ''
      if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
      return `"${text.replace(/"/g, '""')}"`
    }

    const rows = results.map((result) => [
      result.value,
      result.type,
      result.valid ? 'Valid format' : 'Invalid',
      result.error,
      result.listing ?? '',
      result.state ?? '',
      result.year ?? '',
      result.companyType ?? '',
      result.industryCode ?? '',
    ])

    const csv = [headers, ...rows]
      .map((row) => row.map(safeCell).join(','))
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'filesure-validation-results.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const validCount = results.filter((r) => r.valid).length
  const invalidCount = results.length - validCount

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2 text-white">
              <ShieldCheck size={25} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">FileSure</h1>
              <p className="text-xs text-slate-500">Company Identifier Checker</p>
            </div>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            Bulk Validation
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-blue-600">
            MCA IDENTIFIER VALIDATION
          </p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            CIN & LLPIN Checker
          </h2>
          <p className="mt-3 max-w-2xl text-slate-500">
            Validate multiple Indian company and LLP identification numbers
            in one place. Get instant format checks and decoded CIN details.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <FileText className="text-blue-600" size={20} />
              <h3 className="font-semibold">Enter identifiers</h3>
            </div>

            <label className="mb-2 block text-sm font-medium text-slate-700">
              Paste CINs and LLPINs (one per line)
            </label>
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={'L17110MH1973PLC019786\nAAA-1234'}
              rows={9}
              className="w-full resize-y rounded-xl border border-slate-300 bg-slate-50 p-4 font-mono text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <p className="mt-2 text-xs text-slate-400">
              Enter one identifier per line. Blank lines will be ignored.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={handleValidate}
                disabled={!input.trim()}
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Search size={17} />
                Validate identifiers
              </button>

              <button
                onClick={handleReset}
                className="flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </section>

          <aside className="space-y-4">
            <div className="rounded-2xl bg-blue-600 p-6 text-white shadow-sm">
              <Building2 size={25} className="mb-5 text-blue-100" />
              <p className="text-sm text-blue-100">Identifiers checked</p>
              <p className="mt-1 text-4xl font-bold">{results.length}</p>
              <p className="mt-3 text-xs text-blue-100">
                Total input records processed
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Valid formats</span>
                <CheckCircle2 className="text-emerald-500" size={20} />
              </div>
              <p className="mt-2 text-2xl font-bold">{validCount}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Invalid formats</span>
                <XCircle className="text-red-500" size={20} />
              </div>
              <p className="mt-2 text-2xl font-bold">{invalidCount}</p>
            </div>
          </aside>
        </div>

        <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-5">
            <div>
              <h3 className="font-semibold">Validation results</h3>
              <p className="mt-1 text-xs text-slate-500">
                Detailed format validation for each identifier
              </p>
            </div>

            <button
              onClick={exportCSV}
              disabled={results.length === 0}
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>

          {!hasValidated ? (
            <div className="px-6 py-16 text-center">
              <FileText className="mx-auto mb-3 text-slate-300" size={35} />
              <p className="font-medium text-slate-600">No results yet</p>
              <p className="mt-1 text-sm text-slate-400">
                Enter identifiers above and click Validate.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-slate-500">
              No non-empty identifiers were entered.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Identifier</th>
                    <th className="px-5 py-4">Type</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Decoded details / Error</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {results.map((result) => (
                    <tr key={result.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-medium">
                        {result.value}
                      </td>
                      <td className="px-5 py-4">{result.type}</td>
                      <td className="px-5 py-4">
                        {result.valid ? (
                          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                            Valid format
                          </span>
                        ) : (
                          <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                            Invalid
                          </span>
                        )}
                      </td>
                      <td className="min-w-64 px-5 py-4 text-xs text-slate-600">
                        {result.valid && result.type === 'CIN' ? (
                          <div className="space-y-1">
                            <p>Listing: {result.listing}</p>
                            <p>Industry code: {result.industryCode}</p>
                            <p>State code: {result.state}</p>
                            <p>Year: {result.year}</p>
                            <p>Company type code: {result.companyType}</p>
                          </div>
                        ) : result.valid ? (
                          'LLPIN format is valid. No further details encoded here.'
                        ) : (
                          <span className="text-red-600">{result.error}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p className="mt-5 text-center text-xs text-slate-400">
          FileSure performs structural format checks only. It does not verify
          registration or active status against the MCA registry.
        </p>
      </main>
    </div>
  )
}

export default App
