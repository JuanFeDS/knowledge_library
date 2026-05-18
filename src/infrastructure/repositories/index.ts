import { FileNoteRepository } from './file-note-repository'
import type { NoteRepository } from '@/application/ports/note-repository'

export const noteRepository: NoteRepository = new FileNoteRepository()
