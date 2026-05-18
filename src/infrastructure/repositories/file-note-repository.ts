import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkHtml from 'remark-html'
import type { NoteRepository } from '@/application/ports/note-repository'
import type { Note, NotePreview, PendingTopic, GraphData } from '@/domain/note'

const contentDir = path.join(process.cwd(), 'content')

function getMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) return getMarkdownFiles(fullPath)
    if (entry.name.endsWith('.md')) return [fullPath]
    return []
  })
}

function fileToSlug(filePath: string): string {
  return path.basename(filePath, '.md')
}

export class FileNoteRepository implements NoteRepository {
  async getAll(): Promise<NotePreview[]> {
    const files = getMarkdownFiles(contentDir)
    return files.map(filePath => {
      const source = fs.readFileSync(filePath, 'utf-8')
      const { data } = matter(source)
      return {
        slug: fileToSlug(filePath),
        title: data.title ?? 'Sin título',
        summary: data.summary ?? '',
        category: data.category ?? 'General',
        tags: data.tags ?? [],
        date: data.date ?? '',
      }
    })
  }

  async getBySlug(slug: string): Promise<Note | null> {
    const files = getMarkdownFiles(contentDir)
    const filePath = files.find(f => fileToSlug(f) === slug)
    if (!filePath) return null

    const source = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(source)

    const pendingTopics = extractPendingTopics(content)
    const processed = await remark().use(remarkGfm).use(remarkHtml).process(content)
    const html = replacePendingTopics(processed.toString())

    return {
      slug,
      title: data.title ?? 'Sin título',
      summary: data.summary ?? '',
      category: data.category ?? 'General',
      tags: data.tags ?? [],
      date: data.date ?? '',
      links: data.links ?? [],
      pendingTopics,
      content: html,
    }
  }

  async getGraphData(): Promise<GraphData> {
    const files = getMarkdownFiles(contentDir)
    const slugSet = new Set(files.map(fileToSlug))
    const nodes = files.map(filePath => {
      const source = fs.readFileSync(filePath, 'utf-8')
      const { data } = matter(source)
      return {
        id: fileToSlug(filePath),
        title: data.title ?? 'Sin título',
        category: data.category ?? 'General',
        summary: data.summary ?? '',
      }
    })
    const links: GraphData['links'] = []
    for (const filePath of files) {
      const source = fs.readFileSync(filePath, 'utf-8')
      const { data } = matter(source)
      const slug = fileToSlug(filePath)
      for (const target of (data.links ?? [])) {
        if (slugSet.has(target)) links.push({ source: slug, target })
      }
    }
    return { nodes, links }
  }

  async getAllPending(): Promise<PendingTopic[]> {
    const files = getMarkdownFiles(contentDir)
    const pending: PendingTopic[] = []
    for (const filePath of files) {
      const source = fs.readFileSync(filePath, 'utf-8')
      const { data, content } = matter(source)
      const topics = extractPendingTopics(content)
      for (const topic of topics) {
        pending.push({
          topic,
          sourceSlug: fileToSlug(filePath),
          sourceTitle: data.title ?? 'Sin título',
        })
      }
    }
    return pending
  }
}

const PENDING_RE = /\[\[([^\]]+)\]\]/g

function extractPendingTopics(markdown: string): string[] {
  return [...markdown.matchAll(PENDING_RE)].map(m => m[1])
}

function replacePendingTopics(markdown: string): string {
  return markdown.replace(PENDING_RE, (_, topic) =>
    `<span class="pending-topic">${topic}</span>`
  )
}
