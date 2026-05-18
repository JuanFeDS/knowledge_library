import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { StarField } from '@/components/StarField'
import { NavBar } from '@/components/NavBar'
import { NoteReader } from '@/components/NoteReader'
import { noteRepository } from '@/infrastructure/repositories'
import { getNoteBySlug } from '@/application/usecases/get-note-by-slug'
import { getAllNotes } from '@/application/usecases/get-all-notes'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const notes = await getAllNotes(noteRepository)
  return notes.map(note => ({ slug: note.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const note = await getNoteBySlug(noteRepository, slug)
  if (!note) return { title: 'Nota no encontrada' }
  return {
    title: `${note.title} — Knowledge Library`,
    description: note.summary,
  }
}

export default async function NotaPage({ params }: Props) {
  const { slug } = await params
  const note = await getNoteBySlug(noteRepository, slug)
  if (!note) notFound()

  return (
    <div className="relative min-h-screen">
      <StarField />
      <NavBar />
      <main className="relative z-10 max-w-3xl mx-auto px-6 pt-28 pb-24">
        <NoteReader note={note} />
      </main>
    </div>
  )
}
