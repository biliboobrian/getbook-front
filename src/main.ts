import './style.css'
import { registerSW } from 'virtual:pwa-register'
import { search, type SearchResult } from './api'

registerSW({ immediate: true })

const form = document.querySelector<HTMLFormElement>('#search-form')!
const input = document.querySelector<HTMLInputElement>('#q')!
const category = document.querySelector<HTMLSelectElement>('#category')!
const status = document.querySelector<HTMLParagraphElement>('#status')!
const list = document.querySelector<HTMLUListElement>('#results')!
const installBtn = document.querySelector<HTMLButtonElement>('#install-btn')!
const offline = document.querySelector<HTMLParagraphElement>('#offline')!

// --- Installation PWA ---
let deferredPrompt: (Event & { prompt: () => Promise<void> }) | null = null
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  deferredPrompt = e as typeof deferredPrompt
  installBtn.hidden = false
})
installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return
  await deferredPrompt.prompt()
  deferredPrompt = null
  installBtn.hidden = true
})
window.addEventListener('appinstalled', () => (installBtn.hidden = true))

// --- Indicateur hors ligne ---
const updateOnline = () => (offline.hidden = navigator.onLine)
window.addEventListener('online', updateOnline)
window.addEventListener('offline', updateOnline)
updateOnline()

// --- Recherche ---
function renderResult(r: SearchResult): HTMLLIElement {
  const li = document.createElement('li')
  const a = document.createElement('a')
  a.href = r.url
  a.target = '_blank'
  a.rel = 'noopener noreferrer'
  a.textContent = r.title || r.url
  const url = document.createElement('small')
  url.textContent = r.url
  li.append(a, url)
  if (r.content) {
    const p = document.createElement('p')
    p.textContent = r.content
    li.append(p)
  }
  return li
}

async function runSearch(q: string, cat: string) {
  status.textContent = 'Recherche…'
  list.replaceChildren()
  try {
    const data = await search(q, cat)
    status.textContent = `${data.results.length} résultat(s)`
    list.replaceChildren(...data.results.map(renderResult))
  } catch (err) {
    status.textContent = err instanceof Error ? err.message : 'Erreur inconnue'
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault()
  const q = input.value.trim()
  if (!q) return
  const url = new URL(location.href)
  url.searchParams.set('q', q)
  url.searchParams.set('category', category.value)
  history.replaceState(null, '', url)
  runSearch(q, category.value)
})

// Recherche depuis l'URL (?q=...)
const params = new URLSearchParams(location.search)
const initial = params.get('q')
if (initial) {
  input.value = initial
  category.value = params.get('category') ?? 'general'
  runSearch(initial, category.value)
}
