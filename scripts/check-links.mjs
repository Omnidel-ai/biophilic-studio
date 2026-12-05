/**
 * Sitemap + internal link checker (no network, no dependencies).
 * - Every <loc> in sitemap.xml must resolve to a file in the repo (cleanUrls aware).
 * - Every internal href/src in each page must resolve to a file or in-page #anchor id.
 * - Every page must have exactly one canonical that matches its sitemap URL.
 * - tel/wa.me booking links must use the approved number.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ORIGIN = 'https://biophilic-studio.vercel.app'
const fail = []
const pass = []
const ok = (name, cond, detail = '') => (cond ? pass.push(name) : fail.push(name + (detail ? ` — ${detail}` : '')))
const exists = (rel) => fs.existsSync(path.join(root, rel))

// cleanUrls: /foo -> foo.html, / -> index.html
const urlToFile = (pathname) => {
  const clean = decodeURIComponent(pathname).replace(/^\/+/, '')
  if (clean === '') return 'index.html'
  if (exists(clean) && fs.statSync(path.join(root, clean)).isFile()) return clean
  if (exists(`${clean}.html`)) return `${clean}.html`
  if (exists(path.join(clean, 'index.html'))) return path.join(clean, 'index.html')
  return null
}

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8')
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
ok('sitemap has URLs', locs.length >= 3, `found ${locs.length}`)
ok('sitemap URLs unique', new Set(locs).size === locs.length)

const pages = []
for (const loc of locs) {
  ok(`sitemap origin: ${loc}`, loc.startsWith(`${ORIGIN}/`))
  const file = urlToFile(new URL(loc).pathname)
  ok(`sitemap target exists: ${loc}`, !!file)
  if (file) pages.push({ loc, file })
}

for (const { loc, file } of pages) {
  const html = fs.readFileSync(path.join(root, file), 'utf8')
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/)
  ok(`canonical present: ${file}`, !!canon)
  if (canon) ok(`canonical matches sitemap: ${file}`, canon[1] === loc, `${canon[1]} vs ${loc}`)
  ok(`no noindex: ${file}`, !/<meta[^>]+name="robots"[^>]+noindex/i.test(html))

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1])
  const dir = path.posix.dirname(file)
  for (const ref of new Set(refs)) {
    if (/^(mailto:|data:|javascript:)/.test(ref)) continue
    if (ref.startsWith('tel:')) {
      ok(`tel uses approved number: ${file}`, ref === 'tel:+919123987344', ref)
      continue
    }
    if (/^https?:\/\/wa\.me\//.test(ref)) {
      ok(`wa.me uses approved number: ${file}`, ref.startsWith('https://wa.me/919123987344'), ref)
      continue
    }
    if (/^https?:\/\//.test(ref)) {
      // Own-origin absolute links must resolve; external links are not fetched here.
      if (ref.startsWith(ORIGIN)) {
        const u = new URL(ref)
        ok(`own-origin link resolves (${file}): ${ref}`, !!urlToFile(u.pathname))
      }
      continue
    }
    if (ref.startsWith('//')) continue
    const [rawPath, hash] = ref.split('#')
    const cleanPath = rawPath.split('?')[0]
    if (cleanPath === '') {
      if (hash) ok(`anchor #${hash} exists in ${file}`, ids.has(hash))
      continue
    }
    const resolved = cleanPath.startsWith('/')
      ? urlToFile(cleanPath)
      : urlToFile('/' + path.posix.normalize(path.posix.join(dir === '.' ? '' : dir, cleanPath)))
    ok(`internal link resolves (${file}): ${ref}`, !!resolved)
    if (resolved && hash && resolved.endsWith('.html')) {
      const target = fs.readFileSync(path.join(root, resolved), 'utf8')
      ok(`anchor ${ref} exists (${file})`, new RegExp(`\\sid="${hash}"`).test(target))
    }
  }
}

console.log('PASS:', pass.length)
console.log('FAIL:', fail.length)
fail.forEach((f) => console.log('  ✗', f))
process.exit(fail.length ? 1 : 0)
