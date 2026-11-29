export type ContentKind = 'post' | 'note' | 'project'

export interface ProjectEntry {
  title: string
  summary: string
  period: string
  stack: string[]
  link?: string
  repo?: string
  order: number
  slug: string
}

export interface Heading {
  id: string
  text: string
  level: number
}

export interface ContentEntry {
  title: string
  description: string
  date: string
  updated?: string
  category: string
  tags: string[]
  cover?: string
  featured: boolean
  status?: string
  series?: string
  order?: number
  slug: string
  kind: ContentKind
  path: string
  html: string
  headings: Heading[]
  readingTime: number
  text: string
}
