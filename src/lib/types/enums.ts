export const RESOURCE_TYPES = [
  "youtube_video",
  "youtube_playlist",
  "course",
  "article",
  "documentation",
  "pdf",
  "book",
  "tutorial",
  "other",
] as const
export type ResourceType = (typeof RESOURCE_TYPES)[number]

export const SKILL_STATES = [
  "not_started",
  "exposed",
  "practicing",
  "shaky",
  "confident",
  "needs_review",
] as const
export type SkillState = (typeof SKILL_STATES)[number]

export const SESSION_STATUSES = [
  "in_progress",
  "completed",
  "abandoned",
] as const
export type SessionStatus = (typeof SESSION_STATUSES)[number]

export const NOTE_TYPES = [
  "general",
  "confusion",
  "insight",
  "question",
  "takeaway",
] as const
export type NoteType = (typeof NOTE_TYPES)[number]

// Display labels for UI
export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  youtube_video: "YouTube Video",
  youtube_playlist: "YouTube Playlist",
  course: "Course",
  article: "Article",
  documentation: "Documentation",
  pdf: "PDF",
  book: "Book",
  tutorial: "Tutorial",
  other: "Other",
}

export const SKILL_STATE_LABELS: Record<SkillState, string> = {
  not_started: "Not Started",
  exposed: "Exposed",
  practicing: "Practicing",
  shaky: "Shaky",
  confident: "Confident",
  needs_review: "Needs Review",
}

export const NOTE_TYPE_LABELS: Record<NoteType, string> = {
  general: "General",
  confusion: "Confusion",
  insight: "Insight",
  question: "Question",
  takeaway: "Takeaway",
}
