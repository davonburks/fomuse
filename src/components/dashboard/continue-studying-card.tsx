"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play } from "lucide-react"
import type { StudySession, Subject, Resource } from "@/lib/types/entities"
import { formatRelativeTime } from "@/lib/utils/format-date"

interface ContinueStudyingCardProps {
  session: StudySession | null
  subject: Subject | null
  resource: Resource | null
}

export function ContinueStudyingCard({
  session,
  subject,
  resource,
}: ContinueStudyingCardProps) {
  if (!session || !subject) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pick Up Where You Left Off</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Start a study session to track your progress.
          </p>
          <Link href="/subjects">
            <Button variant="outline" size="sm" className="mt-3">
              Browse Subjects
              <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    )
  }

  const isActive = session.status === "in_progress"

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Pick Up Where You Left Off</CardTitle>
          {isActive && (
            <Badge variant="default" className="text-xs">
              In Progress
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <div className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: subject.color }}
            />
            <span className="font-medium">{subject.title}</span>
          </div>
          {resource && (
            <p className="text-sm text-muted-foreground mt-1">
              {resource.title}
            </p>
          )}
          {session.position_bookmark && (
            <p className="text-xs text-muted-foreground mt-1">
              Last position: {session.position_bookmark}
            </p>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {formatRelativeTime(session.started_at)}
          </span>
          <Link
            href={
              isActive
                ? `/sessions/${session.id}`
                : `/subjects/${subject.id}`
            }
          >
            <Button size="sm">
              {isActive ? (
                <>
                  <Play className="mr-1 h-3 w-3" />
                  Continue Session
                </>
              ) : (
                <>
                  Continue Studying
                  <ArrowRight className="ml-1 h-3 w-3" />
                </>
              )}
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
