import Link from 'next/link'
import type { NotePreview } from '@/domain/note'

interface Props {
  note: NotePreview
}

export function NoteCard({ note }: Props) {
  return (
    <Link href={`/notas/${note.slug}`} className="group block h-full">
      <div className="h-full p-6 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-[#7c83fd]/40 hover:bg-white/[0.06] transition-all duration-300">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-[#7c83fd] uppercase tracking-wider">
            {note.category}
          </span>
          <span className="text-xs text-white/30">{note.date}</span>
        </div>
        <h3 className="text-base font-semibold text-white/90 mb-2 group-hover:text-[#a8aeff] transition-colors leading-snug">
          {note.title}
        </h3>
        <p className="text-sm text-white/50 leading-relaxed mb-4 line-clamp-3">
          {note.summary}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {note.tags.map(tag => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-full bg-[#7c83fd]/10 text-[#7c83fd]/80 border border-[#7c83fd]/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
