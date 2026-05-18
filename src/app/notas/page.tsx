import { StarField } from '@/components/StarField'
import { NavBar } from '@/components/NavBar'
import { NoteListClient } from '@/components/NoteListClient'
import { noteRepository } from '@/infrastructure/repositories'
import { getAllNotes } from '@/application/usecases/get-all-notes'

export default async function NotasPage() {
  const notes = await getAllNotes(noteRepository)
  const categories = [...new Set(notes.map(n => n.category))].sort()

  return (
    <div className="relative min-h-screen">
      <StarField />
      <NavBar />
      <main className="relative z-10 max-w-5xl mx-auto px-6 pt-28 pb-20">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white/90 mb-2">Notas</h1>
          <p className="text-white/35 text-sm">
            {notes.length} {notes.length === 1 ? 'nota publicada' : 'notas publicadas'}
          </p>
        </div>
        <NoteListClient notes={notes} categories={categories} />
      </main>
    </div>
  )
}
