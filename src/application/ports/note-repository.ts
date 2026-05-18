import type { Note, NotePreview, PendingTopic, GraphData } from '@/domain/note'

export interface NoteRepository {
  getAll(): Promise<NotePreview[]>
  getBySlug(slug: string): Promise<Note | null>
  getAllPending(): Promise<PendingTopic[]>
  getGraphData(): Promise<GraphData>
}
