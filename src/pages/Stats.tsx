import { useState } from 'react'
import { fetchStats, type StatsResponse } from '../api'

export default function Stats() {
  const [code, setCode] = useState('')
  const [result, setResult] = useState<StatsResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = code.trim()
    if (!trimmed) return

    // Accept either the full short URL or just the code
    const extractedCode = trimmed.includes('/')
      ? trimmed.split('/').pop() ?? trimmed
      : trimmed

    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const data = await fetchStats(extractedCode)
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setResult(null)
    setCode('')
    setError(null)
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full mb-4">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Link analytics
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
          Check your link{' '}
          <span className="bg-gradient-to-r from-indigo-500 to-brand-500 bg-clip-text text-transparent">
            stats
          </span>
        </h1>
        <p className="text-slate-500 text-lg max-w-md mx-auto">
          Enter a short code or full short URL to see how many times it's been clicked.
        </p>
      </div>

      <div className="w-full max-w-xl">
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-100 p-6 sm:p-8">
          {/* Always show the form at the top */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="code-input" className="block text-sm font-medium text-slate-700 mb-2">
                Short code or URL
              </label>
              <input
                id="code-input"
                type="text"
                value={code}
                onChange={e => setCode(e.target.value)}
                placeholder="e.g. a1B2Xpq  or  http://localhost:3010/a1B2Xpq"
                required
                autoFocus
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-shadow text-sm font-mono"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-sm animate-fade-in">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M12 3a9 9 0 110 18A9 9 0 0112 3z" />
                </svg>
                {error}
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={loading || !code.trim()}
                className="flex-1 py-3 px-6 bg-gradient-to-r from-indigo-600 to-brand-600 hover:from-indigo-700 hover:to-brand-700 disabled:from-slate-300 disabled:to-slate-300 text-white font-semibold rounded-xl transition-all duration-150 shadow-sm hover:shadow-md disabled:cursor-not-allowed text-sm"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Looking up…
                  </span>
                ) : (
                  'Fetch Stats'
                )}
              </button>
              {result && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="py-3 px-4 rounded-xl text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </form>

          {/* Stats result */}
          {result && (
            <div className="mt-6 animate-slide-up">
              <div className="h-px bg-slate-100 mb-6" />

              {/* Hit count — big highlight */}
              <div className="flex items-center justify-between bg-gradient-to-r from-brand-50 to-indigo-50 border border-brand-100 rounded-2xl px-6 py-5 mb-4">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Total Clicks</p>
                  <p className="text-5xl font-bold text-brand-600 tabular-nums">
                    {result.hit_count.toLocaleString()}
                  </p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center shadow-sm">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3">
                <StatRow label="Short code">
                  <code className="font-mono font-medium text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-sm">
                    {result.short_code}
                  </code>
                </StatRow>

                <StatRow label="Original URL">
                  <a
                    href={result.long_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-600 hover:underline text-sm truncate max-w-xs inline-block align-bottom"
                  >
                    {result.long_url}
                  </a>
                </StatRow>

                <StatRow label="Created">
                  <span className="text-slate-700 text-sm">{formatDate(result.created_at)}</span>
                </StatRow>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function StatRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
      <span className="text-xs font-medium text-slate-400 uppercase tracking-wide w-28 shrink-0">{label}</span>
      <div className="flex-1 text-right">{children}</div>
    </div>
  )
}
