import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
const refs = [...html.matchAll(/(?:src|href)="((?:images|css|js|videos)\/[^"?#]+)/g)].map((m) => m[1])
const unique = [...new Set(refs)]
const missing = unique.filter((r) => !fs.existsSync(path.join(root, r)))
const formOk = html.includes('1FAIpQLSd0h8d5PgoC9ov9nOaEWz28xPliAnVScFntBrZxCQ1yuYYPgA')
const promoHidden = /id="promo-video"[^>]*\bhidden\b/.test(html)
const hasOpt = html.includes('css/optimization.css')
const hasCfg = html.includes('js/business-config.js')
const oldGeo = html.includes('22.6226')
const secrets = []
for (const file of ['index.html', 'js/main.js', 'js/business-config.js', 'vercel.json']) {
  const t = fs.readFileSync(path.join(root, file), 'utf8')
  if (/api[_-]?key\s*[:=]|BEGIN PRIVATE|service_role|sk_live|sk_test/i.test(t)) secrets.push(file)
}

console.log(
  JSON.stringify(
    {
      assetRefs: unique.length,
      missing,
      googleForm: formOk,
      promoHidden,
      optimizationCss: hasOpt,
      businessConfig: hasCfg,
      oldGeoPresent: oldGeo,
      secretHits: secrets,
    },
    null,
    2
  )
)
process.exit(missing.length || secrets.length || oldGeo || !formOk || !promoHidden ? 1 : 0)
