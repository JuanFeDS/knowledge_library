'use client'

import { useState, useMemo } from 'react'
import Fuse from 'fuse.js'
import { NoteCard } from './NoteCard'
import type { NotePreview } from '@/domain/note'

interface Props {
  notes: NotePreview[]
  categories: string[]
}

export function NoteListClient({ notes, categories }: Props) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const fuse = useMemo(
    () =>
      new Fuse(notes, {
        keys: ['title', 'summary', 'tags', 'category'],
        threshold: 0.35,
      }),
    [notes]
  )

  const filtered = useMemo(() => {
    let result = query ? fuse.search(query).map(r => r.item) : notes
    if (activeCategory) result = result.filter(n => n.category === activeCategory)
    return result
  }, [query, activeCategory, fuse, notes])

  return (
    <div>
      <div className="mb-8 space-y-4">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Buscar por título, tema o etiqueta..."
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/90 placeholder-white/30 focus:outline-none focus:border-[#7c83fd]/50 focus:bg-white/[0.07] transition-all"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeCategory === null
                ? 'bg-[#7c83fd]/25 text-[#a8aeff] border border-[#7c83fd]/50'
                : 'bg-white/5 text-white/45 border border-white/10 hover:bg-white/10'
            }`}
          >
            Todo
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-[#7c83fd]/25 text-[#a8aeff] border border-[#7c83fd]/50'
                  : 'bg-white/5 text-white/45 border border-white/10 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-white/25 mb-5">
        {filtered.length} {filtered.length === 1 ? 'nota' : 'notas'}
      </p>

      {filtered.length === 0 ? (
        <p className="text-center text-white/35 py-20 text-sm">
          No se encontraron notas para &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(note => (
            <NoteCard key={note.slug} note={note} />
          ))}
        </div>
      )}
    </div>
  )
}
