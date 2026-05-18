import type { NoteRepository } from '@/application/ports/note-repository'
import type { Note } from '@/domain/note'

export async function getNoteBySlug(
  repo: NoteRepository,
  slug: string
): Promise<Note | null> {
  return repo.getBySlug(slug)
}
