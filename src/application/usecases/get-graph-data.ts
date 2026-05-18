import type { NoteRepository } from '@/application/ports/note-repository'
import type { GraphData } from '@/domain/note'

export async function getGraphData(repo: NoteRepository): Promise<GraphData> {
  return repo.getGraphData()
}
