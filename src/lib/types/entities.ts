import type {
  ResourceType,
  SkillState,
  SessionStatus,
  NoteType,
} from "./enums"

export interface Profile {
  id: string
  display_name: string | null
  avatar_url: string | null
  timezone: string
  created_at: string
  updated_at: string
}

export interface Subject {
  id: string
  user_id: string
  title: string
  description: string | null
  color: string
  icon: string
  is_archived: boolean
  created_at: string
  updated_at: string
}

export interface Resource {
  id: string
  subject_id: string
  user_id: string
  title: string
  url: string | null
  resource_type: ResourceType
  author: string | null
  estimated_duration_minutes: number | null
  progress_percent: number
  current_position: string | null
  notes_summary: string | null
  is_completed: boolean
  created_at: string
  updated_at: string
}

export interface Skill {
  id: string
  subject_id: string
  user_id: string
  name: string
  description: string | null
  created_at: string
  updated_at: string
}

export interface SkillProgress {
  id: string
  skill_id: string
  user_id: string
  state: SkillState
  confidence_level: number
  last_practiced_at: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface StudySession {
  id: string
  user_id: string
  subject_id: string
  resource_id: string | null
  status: SessionStatus
  started_at: string
  ended_at: string | null
  duration_minutes: number | null
  confidence_rating: number | null
  focus_rating: number | null
  takeaways: string | null
  position_bookmark: string | null
  created_at: string
  updated_at: string
}

export interface Note {
  id: string
  user_id: string
  subject_id: string
  resource_id: string | null
  session_id: string | null
  note_type: NoteType
  content: string
  position_ref: string | null
  is_pinned: boolean
  created_at: string
  updated_at: string
}

export interface ReviewItem {
  id: string
  user_id: string
  subject_id: string
  skill_id: string | null
  note_id: string | null
  title: string
  description: string | null
  is_resolved: boolean
  due_date: string | null
  priority: number
  created_at: string
  updated_at: string
}

// Join types for common queries
export interface SubjectWithStats extends Subject {
  resource_count: number
  skill_count: number
  total_study_minutes: number
  last_studied_at: string | null
}

export interface StudySessionWithDetails extends StudySession {
  subject: Subject
  resource: Resource | null
  notes: Note[]
}

export interface SkillWithProgress extends Skill {
  progress: SkillProgress | null
}
