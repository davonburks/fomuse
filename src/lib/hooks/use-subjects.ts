"use client"

import { useState, useCallback } from "react"
import type { Subject, SubjectWithStats } from "@/lib/types/entities"
import type { CreateSubjectInput, UpdateSubjectInput } from "@/lib/validations/subjects"
import { mockSubjects, mockSubjectsWithStats } from "@/lib/mock-data"

const SUBJECT_COLORS = [
  "#6366f1", "#10b981", "#f59e0b", "#f97316",
  "#ec4899", "#06b6d4", "#8b5cf6", "#64748b",
]

export function useSubjects() {
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects)
  const [subjectsWithStats] = useState<SubjectWithStats[]>(mockSubjectsWithStats)

  const getSubject = useCallback(
    (id: string) => subjects.find((s) => s.id === id) ?? null,
    [subjects]
  )

  const getSubjectWithStats = useCallback(
    (id: string) => subjectsWithStats.find((s) => s.id === id) ?? null,
    [subjectsWithStats]
  )

  const createSubject = useCallback(
    (data: CreateSubjectInput): Subject => {
      const newSubject: Subject = {
        id: `subj-${Date.now()}`,
        user_id: "user-001",
        title: data.title,
        description: data.description ?? null,
        color: data.color ?? SUBJECT_COLORS[subjects.length % SUBJECT_COLORS.length],
        icon: data.icon ?? "book",
        is_archived: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      setSubjects((prev) => [newSubject, ...prev])
      return newSubject
    },
    [subjects.length]
  )

  const updateSubject = useCallback(
    (id: string, data: UpdateSubjectInput) => {
      setSubjects((prev) =>
        prev.map((s) =>
          s.id === id
            ? { ...s, ...data, updated_at: new Date().toISOString() }
            : s
        )
      )
    },
    []
  )

  const deleteSubject = useCallback((id: string) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id))
  }, [])

  return {
    subjects,
    subjectsWithStats,
    getSubject,
    getSubjectWithStats,
    createSubject,
    updateSubject,
    deleteSubject,
  }
}
