import { useState, useRef } from 'react'
import { shortenUrl, type ShortenResponse } from '../api'

export default function Home() {
  const [url, setUrl] = useState('')
  const [result, setResult] = useState<ShortenResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!url.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)
    setCopied(false)
    try {
      const data = await shortenUrl(url.trim())
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  async function handleCopy() {
    if (!result) return
    await navigator.clipboard.writeText(result.short_url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function handleReset() {
    setResult(null)
    setUrl('')
    setError(null)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 text-brand-700 text-xs font-medium px-3 py-1 rounded-full mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
          Free & instant
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
          Shorten any URL<br />
          <span className="bg-gradient-to-r from-brand-500 to-indigo-500 bg-clip-text text-transparent">
            in one click
          </span>
        </h1>
        <p className="text-slate-500 text-lg max-w-md mx-auto">
          Paste a long link, get a clean short URL you can share anywhere.
        </p>
      </div>

      {/* Card */}
      <div className="w-full max-w-xl">
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-100 p-6 sm:p-8">
          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="url-input" className="block text-sm font-medium text-slate-700 mb-2">
                  Your long URL
                </label>
                <input
                  ref={inputRef}
                  id="url-input"
                  type="url"
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  placeholder="https://example.com/very/long/path?query=value"
                  required
                  autoFocus
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-shadow text-sm"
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

              <button
                type="submit"
                disabled={loading || !url.trim()}
                className="w-full py-3 px-6 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 disabled:from-slate-300 disabled:to-slate-300 text-white font-semibold rounded-xl transition-all duration-150 shadow-sm hover:shadow-md disabled:cursor-not-allowed text-sm"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Shortening…
                  </span>
                ) : (
                  'Shorten URL →'
                )}
              </button>
            </form>
          ) : (
            <div className="animate-slide-up space-y-5">
              {/* Success badge */}
              <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 text-sm">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Your short link is ready!
              </div>

              {/* Short URL display */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wide">Short URL</p>
                <div className="flex items-center gap-2">
                  <a
                    href={result.short_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-3 bg-brand-50 border border-brand-200 rounded-xl text-brand-700 font-medium text-sm truncate hover:underline"
                  >
                    {result.short_url}
                  </a>
                  <button
                    onClick={handleCopy}
                    className={`shrink-0 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                      copied
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {copied ? '✓ Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* Original URL */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wide">Original URL</p>
                <p className="text-slate-600 text-sm truncate px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                  {result.long_url}
                </p>
              </div>

              {/* Code badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Code: <code className="font-mono font-medium text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">{result.short_code}</code>
                </span>
                <button
                  onClick={handleReset}
                  className="text-sm text-brand-600 hover:text-brand-800 font-medium transition-colors"
                >
                  ← Shorten another
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Tip */}
        {!result && (
          <p className="text-center text-xs text-slate-400 mt-4">
            Links are permanent once created. Use the Stats page to check click counts.
          </p>
        )}
      </div>
    </div>
  )
}
