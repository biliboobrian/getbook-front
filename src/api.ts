export interface SearchResult {
  title: string
  url: string
  content: string | null
  engine: string | null
  thumbnail: string | null
}

export interface SearchResponse {
  query: string
  results: SearchResult[]
  suggestions: string[]
  number_of_results: number
}

const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

export async function search(q: string, category = 'general', page = 1): Promise<SearchResponse> {
  const params = new URLSearchParams({ q, category, page: String(page) })
  const res = await fetch(`${API_URL}/api/search?${params}`)
  if (!res.ok) throw new Error(`Erreur API (${res.status})`)
  return res.json()
}
