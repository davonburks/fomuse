import type { Subject, SubjectWithStats } from "@/lib/types/entities"

export const mockSubjects: Subject[] = [
  {
    id: "subj-001",
    user_id: "user-001",
    title: "React & Next.js",
    description:
      "Full-stack React development with Next.js App Router, server components, and modern patterns.",
    color: "#6366f1",
    icon: "code",
    is_archived: false,
    created_at: "2025-01-20T10:00:00Z",
    updated_at: "2025-03-12T14:00:00Z",
  },
  {
    id: "subj-002",
    user_id: "user-001",
    title: "PostgreSQL Deep Dive",
    description:
      "Advanced PostgreSQL — query optimization, indexing strategies, window functions, and internals.",
    color: "#10b981",
    icon: "database",
    is_archived: false,
    created_at: "2025-02-01T10:00:00Z",
    updated_at: "2025-03-11T16:00:00Z",
  },
  {
    id: "subj-003",
    user_id: "user-001",
    title: "System Design",
    description:
      "Distributed systems concepts, scalability patterns, and architecture decision-making.",
    color: "#f59e0b",
    icon: "network",
    is_archived: false,
    created_at: "2025-02-15T10:00:00Z",
    updated_at: "2025-03-10T12:00:00Z",
  },
  {
    id: "subj-004",
    user_id: "user-001",
    title: "Blender Fundamentals",
    description: "3D modeling, lighting, materials, and rendering basics in Blender.",
    color: "#f97316",
    icon: "box",
    is_archived: false,
    created_at: "2025-03-01T10:00:00Z",
    updated_at: "2025-03-13T09:00:00Z",
  },
]

export const mockSubjectsWithStats: SubjectWithStats[] = mockSubjects.map(
  (subject) => ({
    ...subject,
    resource_count:
      subject.id === "subj-001"
        ? 3
        : subject.id === "subj-002"
          ? 2
          : subject.id === "subj-003"
            ? 2
            : 1,
    skill_count:
      subject.id === "subj-001"
        ? 4
        : subject.id === "subj-002"
          ? 3
          : subject.id === "subj-003"
            ? 3
            : 2,
    total_study_minutes:
      subject.id === "subj-001"
        ? 480
        : subject.id === "subj-002"
          ? 210
          : subject.id === "subj-003"
            ? 150
            : 45,
    last_studied_at:
      subject.id === "subj-001"
        ? "2025-03-13T18:30:00Z"
        : subject.id === "subj-002"
          ? "2025-03-12T15:00:00Z"
          : subject.id === "subj-003"
            ? "2025-03-10T14:00:00Z"
            : "2025-03-13T11:00:00Z",
  })
)
