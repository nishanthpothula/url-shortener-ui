const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3010'

export interface ShortenResponse {
  short_code: string
  short_url: string
  long_url: string
}

export interface StatsResponse {
  short_code: string
  long_url: string
  created_at: string
  hit_count: number
}

export async function shortenUrl(url: string): Promise<ShortenResponse> {
  const res = await fetch(`${BASE_URL}/shorten`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error ?? 'Failed to shorten URL')
  return data
}

export async function fetchStats(code: string): Promise<StatsResponse> {
  const res = await fetch(`${BASE_URL}/stats/${encodeURIComponent(code)}`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.error ?? 'Failed to fetch stats')
  return data
}
