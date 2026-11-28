import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import YAML from 'yaml'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = join(root, 'dist')
const site = 'https://nem0lee.github.io'

function collect(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? collect(path) : entry.name.endsWith('.md') ? [path] : []
  })
}

function parse(path, kind) {
  const raw = readFileSync(path, 'utf8')
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) throw new Error(`Missing frontmatter: ${path}`)
  const data = YAML.parse(match[1])
  if (data.draft === true) return null
  const slug = path.replace(/\\/g, '/').split('/').pop().replace(/\.md$/, '')
  const plain = raw.slice(match[0].length).replace(/```[\s\S]*?```/g, '').replace(/[#>*_`\[\]()\-]/g, ' ').replace(/\s+/g, ' ').trim()
  return {
    title: String(data.title),
    description: String(data.description ?? ''),
    date: String(data.date),
    path: `/${kind}/${slug}`,
    excerpt: plain.slice(0, 500),
  }
}

const posts = collect(join(root, 'content/posts')).map((path) => parse(path, 'posts')).filter(Boolean).sort((a, b) => b.date.localeCompare(a.date))
const notes = collect(join(root, 'content/notes')).map((path) => parse(path, 'notes')).filter(Boolean)
const xml = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Nem0Lee</title>
    <link>${site}/</link>
    <description>记录网络安全、技术研究与持续学习。</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${posts.map((post) => `<item><title>${xml(post.title)}</title><link>${site}${post.path}</link><guid>${site}${post.path}</guid><pubDate>${new Date(`${post.date}T00:00:00+08:00`).toUTCString()}</pubDate><description>${xml(post.description)}</description></item>`).join('\n    ')}
  </channel>
</rss>`

const staticRoutes = ['/', '/blog', '/articles', '/notes', '/resume', '/about', '/search']
const routes = [...staticRoutes, ...posts.map((post) => post.path), ...notes.map((note) => note.path)]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes.map((path) => `<url><loc>${site}${path}</loc></url>`).join('\n  ')}
</urlset>`

writeFileSync(join(dist, 'rss.xml'), rss)
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`)
console.log(`Generated RSS, sitemap and robots.txt for ${routes.length} routes.`)
