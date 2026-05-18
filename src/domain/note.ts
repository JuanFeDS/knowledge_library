export interface NotePreview {
  slug: string
  title: string
  summary: string
  category: string
  tags: string[]
  date: string
}

export interface Note extends NotePreview {
  content: string
  links: string[]
  pendingTopics: string[]
}

export interface PendingTopic {
  topic: string
  sourceSlug: string
  sourceTitle: string
}

export interface GraphNode {
  id: string
  title: string
  category: string
  summary: string
}

export interface GraphLink {
  source: string
  target: string
}

export interface GraphData {
  nodes: GraphNode[]
  links: GraphLink[]
}
