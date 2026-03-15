"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { StudySession, Subject, Resource } from "@/lib/types/entities"
import { formatRelativeTime } from "@/lib/utils/format-date"
import { formatDuration } from "@/lib/utils/format-duration"

interface RecentSessionsListProps {
  sessions: StudySession[]
  subjects: Subject[]
  resources: Resource[]
}

function ConfidenceStars({ rating }: { rating: number }) {
  return (
    <span className="text-xs text-amber-500">
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </span>
  )
}

export function RecentSessionsList({
  sessions,
  subjects,
  resources,
}: RecentSessionsListProps) {
  const completedSessions = sessions
    .filter((s) => s.status === "completed")
    .slice(0, 5)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Recent Sessions</CardTitle>
          <Link
            href="/sessions"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            View all
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        {completedSessions.length === 0 ? (
          <p className="text-sm text-muted-foreground">No sessions yet.</p>
        ) : (
          <div className="space-y-3">
            {completedSessions.map((session) => {
              const subject = subjects.find((s) => s.id === session.subject_id)
              const resource = resources.find(
                (r) => r.id === session.resource_id
              )

              return (
                <Link
                  key={session.id}
                  href={`/sessions/${session.id}`}
                  className="flex items-start justify-between gap-3 rounded-lg p-2 -mx-2 hover:bg-accent transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {subject && (
                        <div
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: subject.color }}
                        />
                      )}
                      <span className="text-sm font-medium truncate">
                        {subject?.title ?? "Unknown"}
                      </span>
                    </div>
                    {resource && (
                      <p className="text-xs text-muted-foreground truncate mt-0.5">
                        {resource.title}
                      </p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-2">
                      {session.duration_minutes && (
                        <Badge variant="secondary" className="text-xs">
                          {formatDuration(session.duration_minutes)}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 justify-end">
                      {session.confidence_rating && (
                        <ConfidenceStars rating={session.confidence_rating} />
                      )}
                      <span className="text-xs text-muted-foreground">
                        {formatRelativeTime(session.started_at)}
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
