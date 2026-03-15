"use client"

import { use } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, ExternalLink, Play } from "lucide-react"
import { mockResources, mockSubjects, mockSessions, mockNotes } from "@/lib/mock-data"
import { RESOURCE_TYPE_LABELS } from "@/lib/types/enums"
import { formatDuration } from "@/lib/utils/format-duration"
import { formatRelativeTime } from "@/lib/utils/format-date"

export default function ResourceDetailPage({
  params,
}: {
  params: Promise<{ id: string; resourceId: string }>
}) {
  const { id, resourceId } = use(params)
  const resource = mockResources.find((r) => r.id === resourceId)
  const subject = mockSubjects.find((s) => s.id === id)
  const sessions = mockSessions.filter((s) => s.resource_id === resourceId)
  const notes = mockNotes.filter((n) => n.resource_id === resourceId)

  if (!resource || !subject) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Resource not found.</p>
        <Link href={`/subjects/${id}`}>
          <Button variant="outline" className="mt-4">
            Back to Subject
          </Button>
        </Link>
      </div>
    )
  }

  const totalMinutes = sessions
    .filter((s) => s.status === "completed")
    .reduce((sum, s) => sum + (s.duration_minutes ?? 0), 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Link href={`/subjects/${id}`}>
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h2 className="text-2xl font-bold">{resource.title}</h2>
              <div className="flex items-center gap-2 mt-1">
                <div
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: subject.color }}
                />
                <span className="text-sm text-muted-foreground">
                  {subject.title}
                </span>
              </div>
            </div>
          </div>
        </div>
        <Button>
          <Play className="h-4 w-4 mr-1" />
          Start Session
        </Button>
      </div>

      {/* Info cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="py-3">
            <p className="text-xs text-muted-foreground">Type</p>
            <Badge variant="secondary" className="mt-1">
              {RESOURCE_TYPE_LABELS[resource.resource_type]}
            </Badge>
          </CardContent>
        </Card>
        {resource.author && (
          <Card>
            <CardContent className="py-3">
              <p className="text-xs text-muted-foreground">Author</p>
              <p className="text-sm font-medium mt-1">{resource.author}</p>
            </CardContent>
          </Card>
        )}
        <Card>
          <CardContent className="py-3">
            <p className="text-xs text-muted-foreground">Time Spent</p>
            <p className="text-sm font-medium mt-1">
              {formatDuration(totalMinutes)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-3">
            <p className="text-xs text-muted-foreground">Sessions</p>
            <p className="text-sm font-medium mt-1">{sessions.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span>{resource.progress_percent}% complete</span>
            {resource.is_completed && (
              <Badge variant="default">Completed</Badge>
            )}
          </div>
          <Progress value={resource.progress_percent} />
          {resource.current_position && (
            <p className="text-sm text-muted-foreground">
              Current position: {resource.current_position}
            </p>
          )}
          {resource.url && (
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
            >
              Open resource
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </CardContent>
      </Card>

      {/* Notes for this resource */}
      {notes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Notes ({notes.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notes.map((note) => (
              <div key={note.id} className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {note.note_type}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {formatRelativeTime(note.created_at)}
                  </span>
                </div>
                <p className="text-sm">{note.content}</p>
                {note !== notes[notes.length - 1] && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
