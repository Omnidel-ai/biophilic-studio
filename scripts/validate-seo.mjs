import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8')
const fail = []
const pass = []
const ok = (name, cond, detail = '') => {
  if (cond) pass.push(name)
  else fail.push(name + (detail ? ` — ${detail}` : ''))
}

const html = read('index.html')
const robots = read('robots.txt')
const sitemap = read('sitemap.xml')
const main = read('js/main.js')
const cfg = read('js/business-config.js')

ok('title present', /<title>[^<]+<\/title>/.test(html))
ok('meta description', /name="description" content="[^"]+"/.test(html))
ok('canonical production', html.includes('rel="canonical" href="https://biophilic-studio.vercel.app/"'))
ok('no noindex', !/content="[^"]*noindex/i.test(html))
ok('robots allow', /Allow:\s*\//.test(robots))
ok('robots sitemap host', robots.includes('https://biophilic-studio.vercel.app/sitemap.xml'))
ok('sitemap host', sitemap.includes('https://biophilic-studio.vercel.app/'))
ok('phone digits', cfg.includes("phoneDigits: '919123987344'"))
ok('old booking phone removed from config active fields', !/phoneDigits:\s*'919147246587'/.test(cfg))
ok('osm geo lat', cfg.includes('22.5592051') && html.includes('22.5592051'))
ok('podcast section', html.includes('id="podcast"'))
ok('find-us section', html.includes('id="find-us"'))
ok('new town landing exists', fs.existsSync(path.join(root, 'podcast-studio-new-town.html')))
ok('sitemap includes new town page', sitemap.includes('/podcast-studio-new-town'))
ok('guide page exists', fs.existsSync(path.join(root, 'guides/prepare-first-podcast-recording.html')))
ok('sitemap includes guide page', sitemap.includes('/guides/prepare-first-podcast-recording'))
ok('F-127 address in schema', html.includes('F-127, First Floor'))
ok('Block-C in business config display', cfg.includes('Block-C'))
ok('landing tel booking number', read('podcast-studio-new-town.html').includes('tel:+919123987344'))
ok('business config script', html.includes('js/business-config.js'))
ok('promoVideos empty by default', /promoVideos:\s*\[\s*\]/.test(cfg))

// Analytics: ID must be empty or a well-formed G- ID; never hard-coded in HTML; lead event wired.
const ga4 = (cfg.match(/ga4MeasurementId:\s*'([^']*)'/) || [])[1]
ok('ga4 id empty or well-formed', ga4 === '' || /^G-[A-Z0-9]{6,12}$/.test(ga4 || 'x'), `value=${ga4}`)
ok('no hard-coded gtag/GTM in html', ![html, read('podcast-studio-new-town.html'), read('guides/prepare-first-podcast-recording.html')].some((h) => /googletagmanager\.com|gtag\(/.test(h)))
ok('generate_lead event wired', main.includes("track('generate_lead'"))
ok('analytics denies ad consent by default', main.includes("ad_storage: 'denied'") && main.includes("ad_user_data: 'denied'"))

// Opening hours: NOT confirmed by Operations -> must not be published anywhere (site or schema).
// Remove these checks only in the PR that adds Operations-confirmed hours.
const pagesForHours = ['index.html', 'podcast-studio-new-town.html', 'guides/prepare-first-podcast-recording.html']
const allHtml = pagesForHours.map(read).join('\n')
ok('no OpeningHoursSpecification in schema', !/OpeningHoursSpecification|openingHours/i.test(allHtml))
ok('no unconfirmed 8:30/19:00 hours in html', !/8:30|08:30|19:00|7:00\s*PM|৮:৩০/i.test(allHtml))
ok('no unconfirmed hours in config/i18n', !/8:30|08:30|19:00|7:00\s*PM|৮:৩০|hoursOpens|hoursCloses|hoursDisplay/i.test(main + cfg))

const jsonMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
try {
  JSON.parse(jsonMatch[1])
  ok('json-ld parses', true)
} catch (e) {
  ok('json-ld parses', false, String(e.message))
}

const used = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1])
const unique = [...new Set(used)]
const enStart = main.indexOf('en: {')
const bnStart = main.indexOf('bn: {')
const bnEnd = main.indexOf('\n  }', bnStart)
const enBlock = enStart >= 0 && bnStart > enStart ? main.slice(enStart, bnStart) : ''
const bnBlock = bnStart >= 0 && bnEnd > bnStart ? main.slice(bnStart, bnEnd) : ''
const keyRe = /^\s+([a-z0-9_]+):\s/gm
const enKeys = new Set([...enBlock.matchAll(keyRe)].map((m) => m[1]).filter((k) => k !== 'en'))
const bnKeys = new Set([...bnBlock.matchAll(keyRe)].map((m) => m[1]).filter((k) => k !== 'bn'))
const missingEn = unique.filter((k) => !enKeys.has(k))
const missingBn = unique.filter((k) => !bnKeys.has(k))
ok('all i18n keys in EN', missingEn.length === 0, missingEn.slice(0, 20).join(',') || '')
ok('all i18n keys in BN', missingBn.length === 0, missingBn.slice(0, 20).join(',') || '')
ok('EN/BN key counts match', enKeys.size === bnKeys.size, `en=${enKeys.size} bn=${bnKeys.size}`)

console.log('PASS:', pass.length)
pass.forEach((p) => console.log('  ✓', p))
console.log('FAIL:', fail.length)
fail.forEach((f) => console.log('  ✗', f))
process.exit(fail.length ? 1 : 0)
