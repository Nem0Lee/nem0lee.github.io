import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pdf = join(root, 'public', 'resume.pdf')
const out = join(root, 'src', 'generated', 'resume.ts')

let meta = { exists: false }
if (existsSync(pdf)) {
  const stat = statSync(pdf)
  meta = { exists: true, size: stat.size }
}

mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, `export interface ResumeMeta { exists: boolean; size?: number }\nexport const resumeMeta: ResumeMeta = ${JSON.stringify(meta)}\n`)
console.log(`[check-resume] resume.pdf ${meta.exists ? `found (${meta.size} bytes)` : 'not found'} -> src/generated/resume.ts`)
