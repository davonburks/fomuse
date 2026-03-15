import type { Skill, SkillProgress, SkillWithProgress } from "@/lib/types/entities"

export const mockSkills: Skill[] = [
  // React & Next.js
  { id: "skill-001", subject_id: "subj-001", user_id: "user-001", name: "Server Components", description: "React Server Components and streaming", created_at: "2025-01-20T10:00:00Z", updated_at: "2025-03-09T16:45:00Z" },
  { id: "skill-002", subject_id: "subj-001", user_id: "user-001", name: "App Router", description: "Next.js App Router patterns and conventions", created_at: "2025-01-20T10:00:00Z", updated_at: "2025-03-11T11:30:00Z" },
  { id: "skill-003", subject_id: "subj-001", user_id: "user-001", name: "Server Actions", description: "Data mutations with server actions", created_at: "2025-02-01T10:00:00Z", updated_at: "2025-03-11T11:30:00Z" },
  { id: "skill-004", subject_id: "subj-001", user_id: "user-001", name: "Data Fetching", description: "Fetching and caching data in Next.js", created_at: "2025-02-01T10:00:00Z", updated_at: "2025-03-12T14:00:00Z" },
  // PostgreSQL
  { id: "skill-005", subject_id: "subj-002", user_id: "user-001", name: "Window Functions", description: "ROW_NUMBER, RANK, LAG/LEAD, etc.", created_at: "2025-02-01T10:00:00Z", updated_at: "2025-03-12T15:00:00Z" },
  { id: "skill-006", subject_id: "subj-002", user_id: "user-001", name: "Indexing", description: "B-tree, GIN, GiST indexes and optimization", created_at: "2025-02-01T10:00:00Z", updated_at: "2025-03-10T12:00:00Z" },
  { id: "skill-007", subject_id: "subj-002", user_id: "user-001", name: "CTEs", description: "Common Table Expressions and recursive queries", created_at: "2025-02-15T10:00:00Z", updated_at: "2025-03-12T15:00:00Z" },
  // System Design
  { id: "skill-008", subject_id: "subj-003", user_id: "user-001", name: "Load Balancing", description: "Load balancing strategies and algorithms", created_at: "2025-02-15T10:00:00Z", updated_at: "2025-03-10T15:00:00Z" },
  { id: "skill-009", subject_id: "subj-003", user_id: "user-001", name: "Caching", description: "Caching strategies and invalidation", created_at: "2025-02-15T10:00:00Z", updated_at: "2025-03-08T12:00:00Z" },
  { id: "skill-010", subject_id: "subj-003", user_id: "user-001", name: "Database Scaling", description: "Sharding, replication, partitioning", created_at: "2025-03-01T10:00:00Z", updated_at: "2025-03-01T10:00:00Z" },
  // Blender
  { id: "skill-011", subject_id: "subj-004", user_id: "user-001", name: "Modeling", description: "3D mesh modeling and editing", created_at: "2025-03-01T10:00:00Z", updated_at: "2025-03-13T10:30:00Z" },
  { id: "skill-012", subject_id: "subj-004", user_id: "user-001", name: "Modifiers", description: "Subdivision, mirror, and other modifiers", created_at: "2025-03-01T10:00:00Z", updated_at: "2025-03-13T10:30:00Z" },
]

export const mockSkillProgress: SkillProgress[] = [
  { id: "sp-001", skill_id: "skill-001", user_id: "user-001", state: "confident", confidence_level: 80, last_practiced_at: "2025-03-09T16:45:00Z", notes: null, created_at: "2025-01-20T10:00:00Z", updated_at: "2025-03-09T16:45:00Z" },
  { id: "sp-002", skill_id: "skill-002", user_id: "user-001", state: "practicing", confidence_level: 60, last_practiced_at: "2025-03-11T11:30:00Z", notes: null, created_at: "2025-01-20T10:00:00Z", updated_at: "2025-03-11T11:30:00Z" },
  { id: "sp-003", skill_id: "skill-003", user_id: "user-001", state: "practicing", confidence_level: 55, last_practiced_at: "2025-03-11T11:30:00Z", notes: null, created_at: "2025-02-01T10:00:00Z", updated_at: "2025-03-11T11:30:00Z" },
  { id: "sp-004", skill_id: "skill-004", user_id: "user-001", state: "shaky", confidence_level: 35, last_practiced_at: "2025-03-12T14:00:00Z", notes: "Still confused about generateStaticParams", created_at: "2025-02-01T10:00:00Z", updated_at: "2025-03-12T14:00:00Z" },
  { id: "sp-005", skill_id: "skill-005", user_id: "user-001", state: "practicing", confidence_level: 60, last_practiced_at: "2025-03-12T15:00:00Z", notes: null, created_at: "2025-02-01T10:00:00Z", updated_at: "2025-03-12T15:00:00Z" },
  { id: "sp-006", skill_id: "skill-006", user_id: "user-001", state: "exposed", confidence_level: 25, last_practiced_at: "2025-03-10T12:00:00Z", notes: null, created_at: "2025-02-01T10:00:00Z", updated_at: "2025-03-10T12:00:00Z" },
  { id: "sp-007", skill_id: "skill-007", user_id: "user-001", state: "needs_review", confidence_level: 30, last_practiced_at: "2025-03-12T15:00:00Z", notes: "CTE vs subquery — need to clarify", created_at: "2025-02-15T10:00:00Z", updated_at: "2025-03-12T15:00:00Z" },
  { id: "sp-008", skill_id: "skill-008", user_id: "user-001", state: "shaky", confidence_level: 40, last_practiced_at: "2025-03-10T15:00:00Z", notes: "Need to understand consistent hashing better", created_at: "2025-02-15T10:00:00Z", updated_at: "2025-03-10T15:00:00Z" },
  { id: "sp-009", skill_id: "skill-009", user_id: "user-001", state: "exposed", confidence_level: 20, last_practiced_at: "2025-03-08T12:00:00Z", notes: null, created_at: "2025-02-15T10:00:00Z", updated_at: "2025-03-08T12:00:00Z" },
  { id: "sp-010", skill_id: "skill-010", user_id: "user-001", state: "not_started", confidence_level: 0, last_practiced_at: null, notes: null, created_at: "2025-03-01T10:00:00Z", updated_at: "2025-03-01T10:00:00Z" },
  { id: "sp-011", skill_id: "skill-011", user_id: "user-001", state: "exposed", confidence_level: 30, last_practiced_at: "2025-03-13T10:30:00Z", notes: null, created_at: "2025-03-01T10:00:00Z", updated_at: "2025-03-13T10:30:00Z" },
  { id: "sp-012", skill_id: "skill-012", user_id: "user-001", state: "shaky", confidence_level: 25, last_practiced_at: "2025-03-13T10:30:00Z", notes: "Subdivision modifier is confusing", created_at: "2025-03-01T10:00:00Z", updated_at: "2025-03-13T10:30:00Z" },
]

export const mockSkillsWithProgress: SkillWithProgress[] = mockSkills.map(
  (skill) => ({
    ...skill,
    progress:
      mockSkillProgress.find((sp) => sp.skill_id === skill.id) ?? null,
  })
)
