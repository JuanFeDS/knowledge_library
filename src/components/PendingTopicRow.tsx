'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createNoteFromTopic } from '@/app/actions/create-note'
import type { PendingTopic } from '@/domain/note'

const CATEGORIES = [
  'Machine Learning',
  'Estadística',
  'Ingeniería de Datos',
  'Python',
  'General',
]

export function PendingTopicRow({ item }: { item: PendingTopic }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')
  const [category, setCategory] = useState(CATEGORIES[0])

  async function handleCreate() {
    setStatus('loading')
    await createNoteFromTopic(item.topic, category)
    setStatus('done')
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

      {status === 'done' ? (
        <span className="text-xs text-emerald-400/80 shrink-0">Archivo creado</span>
      ) : (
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
            onClick={handleCreate}
            disabled={status === 'loading'}
            className="text-xs px-3 py-1 rounded-md bg-[#7c83fd]/15 text-[#7c83fd] border border-[#7c83fd]/25 hover:bg-[#7c83fd]/25 transition-colors disabled:opacity-40"
          >
            {status === 'loading' ? '...' : 'Generar nota'}
          </button>
        </div>
      )}
    </div>
  )
}
