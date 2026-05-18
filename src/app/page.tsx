import Link from 'next/link'
import { StarField } from '@/components/StarField'
import { NavBar } from '@/components/NavBar'
import { noteRepository } from '@/infrastructure/repositories'
import { getAllNotes } from '@/application/usecases/get-all-notes'

export default async function HomePage() {
  const notes = await getAllNotes(noteRepository)

  return (
    <div className="relative min-h-screen">
      <StarField />
      <NavBar />
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <p className="text-[#7c83fd] text-xs font-medium tracking-[0.25em] uppercase mb-5">
          Base de Conocimiento
        </p>
        <h1 className="text-5xl sm:text-6xl font-bold text-white/95 mb-5 leading-tight">
          Knowledge
          <br />
          <span className="text-[#7c83fd]">Library</span>
        </h1>
        <p className="max-w-sm text-white/50 text-base leading-relaxed mb-10">
          Conceptos de ingeniería y ciencia de datos explicados de forma clara y accesible.
        </p>
        <Link
          href="/notas"
          className="px-6 py-3 rounded-full bg-[#7c83fd]/15 text-[#a8aeff] border border-[#7c83fd]/35 hover:bg-[#7c83fd]/25 hover:border-[#7c83fd]/55 transition-all font-medium text-sm"
        >
          Explorar {notes.length} {notes.length === 1 ? 'nota' : 'notas'} →
        </Link>

        {notes.length > 0 && (
          <div className="mt-16 text-left w-full max-w-md">
            <p className="text-[10px] text-white/25 uppercase tracking-[0.2em] mb-4">
              Recientes
            </p>
            <div className="space-y-1.5">
              {notes.slice(0, 4).map(note => (
                <Link
                  key={note.slug}
                  href={`/notas/${note.slug}`}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg border border-white/5 hover:border-[#7c83fd]/25 hover:bg-white/[0.04] transition-all group"
                >
                  <span className="text-[#7c83fd]/50 text-xs shrink-0">✦</span>
                  <span className="text-sm text-white/65 group-hover:text-white/85 transition-colors truncate">
                    {note.title}
                  </span>
                  <span className="ml-auto text-xs text-white/20 shrink-0 hidden sm:block">
                    {note.category}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
