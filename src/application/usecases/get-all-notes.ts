import type { NoteRepository } from '@/application/ports/note-repository'
import type { NotePreview } from '@/domain/note'

export async function getAllNotes(repo: NoteRepository): Promise<NotePreview[]> {
  const notes = await repo.getAll()
  return notes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
