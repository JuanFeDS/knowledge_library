'use server'

import fs from 'fs'
import path from 'path'

function toSlug(topic: string): string {
  return topic
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export async function createNoteFromTopic(
  topic: string,
  category: string
): Promise<{ slug: string; path: string }> {
  const slug = toSlug(topic)
  const categoryDir = toSlug(category)
  const dir = path.join(process.cwd(), 'content', categoryDir)
  const filePath = path.join(dir, `${slug}.md`)

  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (fs.existsSync(filePath)) return { slug, path: filePath }

  const today = new Date().toISOString().split('T')[0]
  const template = `---
title: "${topic}"
summary: ""
category: "${category}"
tags: []
date: "${today}"
links: []
---

## La idea central

`

  fs.writeFileSync(filePath, template, 'utf-8')
  return { slug, path: filePath }
}
