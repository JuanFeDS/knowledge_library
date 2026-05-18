import Link from 'next/link'
import type { Note } from '@/domain/note'

interface Props {
  note: Note
}

export function NoteReader({ note }: Props) {
  return (
    <article className="max-w-2xl mx-auto">
      <header className="mb-10">
        <Link
          href="/notas"
          className="inline-flex items-center gap-1.5 text-sm text-white/35 hover:text-[#7c83fd] transition-colors mb-8"
        >
          ← Volver a notas
        </Link>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-medium text-[#7c83fd] uppercase tracking-wider">
            {note.category}
          </span>
          <span className="text-xs text-white/30">{note.date}</span>
        </div>
        <h1 className="text-3xl font-bold text-white/95 leading-tight mb-4">
          {note.title}
        </h1>
        <p className="text-lg text-white/55 leading-relaxed">
          {note.summary}
        </p>
        <div className="flex flex-wrap gap-2 mt-5">
          {note.tags.map(tag => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full bg-[#7c83fd]/10 text-[#7c83fd]/80 border border-[#7c83fd]/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>
      <hr className="border-white/8 mb-10" />
      <div
        className="note-content"
        dangerouslySetInnerHTML={{ __html: note.content }}
      />
    </article>
  )
}
