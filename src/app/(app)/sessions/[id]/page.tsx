"use client"

import { use, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Square, Plus } from "lucide-react"
import { SessionTimer } from "@/components/sessions/session-timer"
import { ConfidenceRating } from "@/components/sessions/confidence-rating"
import { mockSessions, mockSubjects, mockResources, mockNotes } from "@/lib/mock-data"
import { NOTE_TYPES, NOTE_TYPE_LABELS } from "@/lib/types/enums"
import { formatDuration } from "@/lib/utils/format-duration"
import { formatRelativeTime } from "@/lib/utils/format-date"
import { toast } from "sonner"

export default function SessionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const session = mockSessions.find((s) => s.id === id)
  const subject = session
    ? mockSubjects.find((s) => s.id === session.subject_id)
    : null
  const resource = session?.resource_id
    ? mockResources.find((r) => r.id === session.resource_id)
    : null
  const sessionNotes = mockNotes.filter((n) => n.session_id === id)

  const [noteContent, setNoteContent] = useState("")
  const [noteType, setNoteType] = useState<string>("general")
  const [confidenceRating, setConfidenceRating] = useState(0)
  const [focusRating, setFocusRating] = useState(0)
  const [takeaways, setTakeaways] = useState("")

  if (!session || !subject) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Session not found.</p>
        <Link href="/sessions">
          <Button variant="outline" className="mt-4">
            Back to Sessions
          </Button>
        </Link>
      </div>
    )
  }

  const isActive = session.status === "in_progress"

  const handleAddNote = () => {
    if (!noteContent.trim()) return
    toast.success("Note added")
    setNoteContent("")
  }

  const handleEndSession = () => {
    if (confidenceRating === 0 || focusRating === 0) {
      toast.error("Please rate your confidence and focus")
      return
    }
    toast.success("Session ended!")
    // TODO: update session in Supabase
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/sessions">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <div className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: subject.color }}
            />
            <h2 className="text-xl font-bold">{subject.title}</h2>
            <Badge
              variant={isActive ? "default" : "secondary"}
              className="text-xs"
            >
              {isActive ? "In Progress" : "Completed"}
            </Badge>
          </div>
          {resource && (
            <p className="text-sm text-muted-foreground mt-0.5">
              {resource.title}
            </p>
          )}
        </div>
      </div>

      {/* Timer */}
      <Card>
        <CardContent className="py-6">
          <SessionTimer startedAt={session.started_at} isRunning={isActive} />
        </CardContent>
      </Card>

      {isActive ? (
        <>
          {/* Quick note during session */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Add Note</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2">
                <Select value={noteType} onValueChange={(v) => v && setNoteType(v)}>
                  <SelectTrigger className="w-36">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {NOTE_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {NOTE_TYPE_LABELS[type]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Textarea
                placeholder="Write a note, question, or confusion..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                rows={3}
              />
              <Button
                size="sm"
                onClick={handleAddNote}
                disabled={!noteContent.trim()}
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Note
              </Button>
            </CardContent>
          </Card>

          {/* Session notes */}
          {sessionNotes.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Session Notes ({sessionNotes.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {sessionNotes.map((note) => (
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
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* End session */}
          <Card className="border-destructive/20">
            <CardHeader>
              <CardTitle className="text-base">End Session</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ConfidenceRating
                value={confidenceRating}
                onChange={setConfidenceRating}
                label="How confident do you feel?"
              />
              <ConfidenceRating
                value={focusRating}
                onChange={setFocusRating}
                label="How focused were you?"
              />
              <div className="space-y-2">
                <Label>Takeaways (optional)</Label>
                <Textarea
                  placeholder="What did you learn? What's the main takeaway?"
                  value={takeaways}
                  onChange={(e) => setTakeaways(e.target.value)}
                  rows={3}
                />
              </div>
              <Button
                variant="destructive"
                onClick={handleEndSession}
                className="w-full"
              >
                <Square className="h-4 w-4 mr-1" />
                End Session
              </Button>
            </CardContent>
          </Card>
        </>
      ) : (
        /* Completed session summary */
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardContent className="py-3">
                <p className="text-xs text-muted-foreground">Duration</p>
                <p className="text-lg font-bold mt-1">
                  {session.duration_minutes
                    ? formatDuration(session.duration_minutes)
                    : "—"}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="py-3">
                <p className="text-xs text-muted-foreground">Confidence</p>
                <p className="text-lg mt-1">
                  {session.confidence_rating
                    ? "★".repeat(session.confidence_rating) +
                      "☆".repeat(5 - session.confidence_rating)
                    : "—"}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="py-3">
                <p className="text-xs text-muted-foreground">Focus</p>
                <p className="text-lg mt-1">
                  {session.focus_rating
                    ? "★".repeat(session.focus_rating) +
                      "☆".repeat(5 - session.focus_rating)
                    : "—"}
                </p>
              </CardContent>
            </Card>
          </div>

          {session.takeaways && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Takeaways</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{session.takeaways}</p>
              </CardContent>
            </Card>
          )}

          {session.position_bookmark && (
            <p className="text-sm text-muted-foreground">
              Left off at: {session.position_bookmark}
            </p>
          )}

          {sessionNotes.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Notes ({sessionNotes.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {sessionNotes.map((note, i) => (
                  <div key={note.id}>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary" className="text-xs">
                        {note.note_type}
                      </Badge>
                    </div>
                    <p className="text-sm">{note.content}</p>
                    {i < sessionNotes.length - 1 && (
                      <Separator className="mt-3" />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
