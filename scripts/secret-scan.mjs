/**
 * Dependency-free secret scan over tracked files (git ls-files).
 * Flags high-confidence credential shapes. Public identifiers (Google Form IDs,
 * Maps URLs, phone numbers) are intentionally NOT flagged.
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const files = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' })
  .split('\n')
  .filter(Boolean)
  .filter((f) => !/\.(png|jpe?g|gif|webp|mp4|webm|ico|woff2?)$/i.test(f))

const rules = [
  ['private key block', /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
  ['GitHub token', /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}\b/],
  ['GitHub fine-grained PAT', /\bgithub_pat_[A-Za-z0-9_]{40,}\b/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['Stripe live/test secret', /\bsk_(?:live|test)_[0-9A-Za-z]{16,}\b/],
  ['Slack token', /\bxox[abprs]-[0-9A-Za-z-]{10,}\b/],
  ['Vercel token-like', /\bvercel_[A-Za-z0-9]{24,}\b/i],
  ['Supabase service role', /service_role/i],
  ['inline secret assignment', /\b(?:api[_-]?key|secret|password|passwd|access[_-]?token)\b\s*[:=]\s*['"][^'"\s]{12,}['"]/i],
  ['.env file tracked', /^\.env(\.|$)/],
]

const hits = []
for (const f of files) {
  // These scripts contain the detection patterns themselves, not secrets.
  if (f === 'scripts/secret-scan.mjs' || f === 'scripts/review-assets.mjs') continue
  if (rules.at(-1)[1].test(path.basename(f))) hits.push(`${f}: ${rules.at(-1)[0]}`)
  let text
  try {
    text = fs.readFileSync(path.join(root, f), 'utf8')
  } catch {
    continue
  }
  text.split('\n').forEach((line, i) => {
    for (const [name, re] of rules.slice(0, -1)) if (re.test(line)) hits.push(`${f}:${i + 1}: ${name}`)
  })
}

console.log(`Scanned ${files.length} tracked files`)
if (hits.length) {
  console.log('SECRET SCAN FAILED:')
  hits.forEach((h) => console.log('  ✗', h))
  process.exit(1)
}
console.log('Secret scan clean')
