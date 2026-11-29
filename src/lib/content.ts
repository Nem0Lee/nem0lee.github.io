import MarkdownIt from 'markdown-it'
import YAML from 'yaml'
import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import c from 'highlight.js/lib/languages/c'
import cpp from 'highlight.js/lib/languages/cpp'
import css from 'highlight.js/lib/languages/css'
import diff from 'highlight.js/lib/languages/diff'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import go from 'highlight.js/lib/languages/go'
import http from 'highlight.js/lib/languages/http'
import ini from 'highlight.js/lib/languages/ini'
import java from 'highlight.js/lib/languages/java'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import nginx from 'highlight.js/lib/languages/nginx'
import python from 'highlight.js/lib/languages/python'
import rust from 'highlight.js/lib/languages/rust'
import shell from 'highlight.js/lib/languages/shell'
import sql from 'highlight.js/lib/languages/sql'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'
import type { ContentEntry, ContentKind, Heading, ProjectEntry } from '@/types/content'

const languages = { bash, c, cpp, css, diff, dockerfile, go, http, ini, java, javascript, json, nginx, python, rust, shell, sql, typescript, xml, yaml }
Object.entries(languages).forEach(([name, language]) => hljs.registerLanguage(name, language))
hljs.registerAliases(['js'], { languageName: 'javascript' })
hljs.registerAliases(['ts'], { languageName: 'typescript' })
hljs.registerAliases(['sh', 'zsh'], { languageName: 'bash' })
hljs.registerAliases(['yml'], { languageName: 'yaml' })
hljs.registerAliases(['html', 'vue'], { languageName: 'xml' })
hljs.registerAliases(['py'], { languageName: 'python' })

function slugify(value: string) {
  return value.trim().toLowerCase().replace(/<[^>]*>/g, '').replace(/[`*_~[\]()]/g, '').replace(/\s+/g, '-').replace(/[^\p{Letter}\p{Number}\-_]/gu, '') || 'section'
}

export function renderMarkdown(source: string) {
  const headings: Heading[] = []
  const slugCounts = new Map<string, number>()
  const md: MarkdownIt = MarkdownIt({
    html: false,
    linkify: true,
    typographer: true,
    highlight(code, language): string {
      if (language && hljs.getLanguage(language)) {
        return `<pre><code class="hljs language-${md.utils.escapeHtml(language)}">${hljs.highlight(code, { language, ignoreIllegals: true }).value}</code></pre>`
      }
      return `<pre><code class="hljs">${md.utils.escapeHtml(code)}</code></pre>`
    },
  })

  md.renderer.rules.heading_open = (tokens, index) => {
    const level = Number(tokens[index].tag.slice(1))
    const text = tokens[index + 1]?.content ?? ''
    const base = slugify(text)
    const count = slugCounts.get(base) ?? 0
    slugCounts.set(base, count + 1)
    const id = count ? `${base}-${count}` : base
    if (level === 2 || level === 3) headings.push({ id, text, level })
    return `<h${level} id="${id}">`
  }

  const defaultLink = md.renderer.rules.link_open ?? ((tokens, index, options, _env, self) => self.renderToken(tokens, index, options))
  md.renderer.rules.link_open = (tokens, index, options, env, self) => {
    const href = tokens[index].attrGet('href') ?? ''
    if (/^https?:\/\//.test(href)) {
      tokens[index].attrSet('target', '_blank')
      tokens[index].attrSet('rel', 'noopener noreferrer')
    }
    return defaultLink(tokens, index, options, env, self)
  }

  const defaultImage = md.renderer.rules.image ?? ((tokens, index, options, _env, self) => self.renderToken(tokens, index, options))
  md.renderer.rules.image = (tokens, index, options, env, self) => {
    tokens[index].attrSet('loading', 'lazy')
    tokens[index].attrSet('decoding', 'async')
    return defaultImage(tokens, index, options, env, self)
  }

  const html = md.render(source)
  return { html, headings, text: html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() }
}

function parseEntry(filePath: string, raw: string, kind: ContentKind): ContentEntry | null {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) throw new Error(`Missing frontmatter: ${filePath}`)
  const data = YAML.parse(match[1]) as Record<string, unknown>
  if (data.draft === true) return null
  const body = raw.slice(match[0].length)
  const { html, headings, text } = renderMarkdown(body)
  const fileName = filePath.split('/').pop()?.replace(/\.md$/, '') ?? ''
  const segment = kind === 'post' ? 'posts' : 'notes'
  const category = String(data.category ?? (kind === 'note' ? filePath.split(`/notes/`)[1]?.split('/')[0] : '未分类'))
  return {
    title: String(data.title ?? fileName),
    description: String(data.description ?? ''),
    date: String(data.date ?? ''),
    updated: data.updated ? String(data.updated) : undefined,
    category,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    cover: data.cover ? String(data.cover) : undefined,
    featured: data.featured === true,
    status: data.status ? String(data.status) : undefined,
    series: data.series ? String(data.series) : undefined,
    order: typeof data.order === 'number' ? data.order : undefined,
    slug: fileName,
    kind,
    path: `/${segment}/${fileName}`,
    html,
    headings,
    readingTime: Math.max(1, Math.ceil(text.length / 450)),
    text,
  }
}

const postModules = import.meta.glob('/content/posts/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const noteModules = import.meta.glob('/content/notes/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export const posts = Object.entries(postModules)
  .map(([path, raw]) => parseEntry(path, raw, 'post'))
  .filter((entry): entry is ContentEntry => entry !== null)
  .sort((a, b) => b.date.localeCompare(a.date))

export const notes = Object.entries(noteModules)
  .map(([path, raw]) => parseEntry(path, raw, 'note'))
  .filter((entry): entry is ContentEntry => entry !== null)
  .sort((a, b) => b.date.localeCompare(a.date))

export const allContent = [...posts, ...notes]
export const featuredPost = posts.find((post) => post.featured) ?? posts[0]

function parseProject(filePath: string, raw: string): ProjectEntry | null {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) throw new Error(`Missing frontmatter: ${filePath}`)
  const data = YAML.parse(match[1]) as Record<string, unknown>
  if (data.draft === true) return null
  const fileName = filePath.split('/').pop()?.replace(/\.md$/, '') ?? ''
  return {
    title: String(data.title ?? fileName),
    summary: String(data.summary ?? ''),
    period: String(data.period ?? ''),
    stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
    link: data.link ? String(data.link) : undefined,
    repo: data.repo ? String(data.repo) : undefined,
    order: typeof data.order === 'number' ? data.order : 99,
    slug: fileName,
  }
}

const projectModules = import.meta.glob('/content/projects/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export const projects = Object.entries(projectModules)
  .map(([path, raw]) => parseProject(path, raw))
  .filter((entry): entry is ProjectEntry => entry !== null)
  .sort((a, b) => a.order - b.order)

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}

export function getNote(slug: string) {
  return notes.find((note) => note.slug === slug)
}

export function formatDate(date: string) {
  if (!date) return ''
  return new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(`${date}T00:00:00+08:00`))
}

export function readingLabel(entry: ContentEntry) {
  return `约 ${entry.readingTime} 分钟`
}
