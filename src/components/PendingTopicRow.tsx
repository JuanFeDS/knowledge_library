'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { PendingTopic } from '@/domain/note'

const CATEGORIES = [
  'Machine Learning',
  'Estadística',
  'Ingeniería de Datos',
  'Python',
  'General',
]

function toSlug(topic: string): string {
  return topic
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function buildTemplate(topic: string, category: string): string {
  const today = new Date().toISOString().split('T')[0]
  return `---
title: "${topic}"
summary: ""
category: "${category}"
tags: []
date: "${today}"
links: []
---

## La idea central

`
}

export function PendingTopicRow({ item }: { item: PendingTopic }) {
  const [status, setStatus] = useState<'idle' | 'copied'>('idle')
  const [category, setCategory] = useState(CATEGORIES[0])

  async function handleCopy() {
    const slug = toSlug(item.topic)
    const categoryDir = toSlug(category)
    const template = buildTemplate(item.topic, category)
    const full = `# Archivo: content/${categoryDir}/${slug}.md\n\n${template}`
    await navigator.clipboard.writeText(full)
    setStatus('copied')
    setTimeout(() => setStatus('idle'), 2000)
  }

  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-white/6 group">
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="text-[#e8eaf6] font-medium truncate">{item.topic}</span>
        <span className="text-xs text-white/30">
          desde{' '}
          <Link
            href={`/notas/${item.sourceSlug}`}
            className="text-[#7c83fd]/60 hover:text-[#7c83fd] transition-colors"
          >
            {item.sourceTitle}
          </Link>
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="text-xs bg-white/5 border border-white/10 rounded-md px-2 py-1 text-white/60 focus:outline-none focus:border-[#7c83fd]/40"
        >
          {CATEGORIES.map(c => (
            <option key={c} value={c} className="bg-[#0f1228]">{c}</option>
          ))}
        </select>
        <button
          onClick={handleCopy}
          className="text-xs px-3 py-1 rounded-md border transition-colors"
          style={
            status === 'copied'
              ? { background: 'rgba(52,211,153,0.12)', color: '#34d399', borderColor: 'rgba(52,211,153,0.3)' }
              : { background: 'rgba(124,131,253,0.12)', color: '#7c83fd', borderColor: 'rgba(124,131,253,0.25)' }
          }
        >
          {status === 'copied' ? 'Copiado ✓' : 'Copiar plantilla'}
        </button>
      </div>
    </div>
  )
}
