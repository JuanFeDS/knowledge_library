import type { NoteRepository } from '@/application/ports/note-repository'
import type { PendingTopic } from '@/domain/note'

export async function getAllPending(repo: NoteRepository): Promise<PendingTopic[]> {
  return repo.getAllPending()
}
