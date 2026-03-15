"use client"

import { StatsOverview } from "@/components/dashboard/stats-overview"
import { ContinueStudyingCard } from "@/components/dashboard/continue-studying-card"
import { RecentSessionsList } from "@/components/dashboard/recent-sessions-list"
import { SubjectSummaryList } from "@/components/dashboard/subject-summary-list"
import { ReviewReminder } from "@/components/dashboard/review-reminder"
import {
  mockSubjects,
  mockSubjectsWithStats,
  mockResources,
  mockSessions,
  mockReviewItems,
} from "@/lib/mock-data"

export default function DashboardPage() {
  // Find active or most recent session for "continue studying"
  const activeSession = mockSessions.find((s) => s.status === "in_progress")
  const continueSession =
    activeSession ?? mockSessions.find((s) => s.status === "completed") ?? null
  const continueSubject = continueSession
    ? mockSubjects.find((s) => s.id === continueSession.subject_id) ?? null
    : null
  const continueResource = continueSession?.resource_id
    ? mockResources.find((r) => r.id === continueSession.resource_id) ?? null
    : null

  // Stats
  const totalStudyMinutes = mockSubjectsWithStats.reduce(
    (sum, s) => sum + s.total_study_minutes,
    0
  )
  const completedSessions = mockSessions.filter(
    (s) => s.status === "completed"
  )
  const pendingReviews = mockReviewItems.filter((r) => !r.is_resolved)

  return (
    <div className="space-y-6">
      <StatsOverview
        totalSubjects={mockSubjects.length}
        totalStudyMinutes={totalStudyMinutes}
        sessionsThisWeek={completedSessions.length}
        reviewItemsPending={pendingReviews.length}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-6 lg:col-span-2">
          <ContinueStudyingCard
            session={continueSession}
            subject={continueSubject}
            resource={continueResource}
          />
          <RecentSessionsList
            sessions={mockSessions}
            subjects={mockSubjects}
            resources={mockResources}
          />
        </div>

        {/* Sidebar column */}
        <div className="space-y-6">
          <ReviewReminder
            reviewItems={mockReviewItems}
            subjects={mockSubjects}
          />
          <SubjectSummaryList subjects={mockSubjectsWithStats} />
        </div>
      </div>
    </div>
  )
}
