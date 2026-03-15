"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Plus, Play } from "lucide-react"
import { mockSessions, mockSubjects, mockResources } from "@/lib/mock-data"
import { formatDuration } from "@/lib/utils/format-duration"
import { formatRelativeTime } from "@/lib/utils/format-date"
import { toast } from "sonner"

export default function SessionsPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState("")
  const [selectedResource, setSelectedResource] = useState("")

  const activeSessions = mockSessions.filter((s) => s.status === "in_progress")
  const completedSessions = mockSessions.filter((s) => s.status === "completed")

  const subjectResources = selectedSubject
    ? mockResources.filter((r) => r.subject_id === selectedSubject)
    : []

  const handleStartSession = () => {
    if (!selectedSubject) return
    toast.success("Session started!")
    setDialogOpen(false)
    // TODO: create session and redirect to /sessions/[id]
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {mockSessions.length} total session
          {mockSessions.length !== 1 ? "s" : ""}
        </p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button size="sm" />}>
            <Plus className="h-4 w-4 mr-1" />
            New Session
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Start Study Session</DialogTitle>
              <DialogDescription>
                Choose a subject and optionally a resource to study.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Subject</Label>
                <Select value={selectedSubject} onValueChange={(v) => v && setSelectedSubject(v)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose a subject..." />
                  </SelectTrigger>
                  <SelectContent>
                    {mockSubjects.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {subjectResources.length > 0 && (
                <div className="space-y-2">
                  <Label>Resource (optional)</Label>
                  <Select value={selectedResource} onValueChange={(v) => v && setSelectedResource(v)}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choose a resource..." />
                    </SelectTrigger>
                    <SelectContent>
                      {subjectResources.map((r) => (
                        <SelectItem key={r.id} value={r.id}>
                          {r.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleStartSession} disabled={!selectedSubject}>
                  <Play className="h-4 w-4 mr-1" />
                  Start
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Active sessions */}
      {activeSessions.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium">Active Sessions</h3>
          {activeSessions.map((session) => {
            const subject = mockSubjects.find(
              (s) => s.id === session.subject_id
            )
            const resource = mockResources.find(
              (r) => r.id === session.resource_id
            )
            return (
              <Link key={session.id} href={`/sessions/${session.id}`}>
                <Card className="border-primary/30 hover:border-primary/50 transition-colors">
                  <CardContent className="flex items-center justify-between py-3">
                    <div>
                      <div className="flex items-center gap-2">
                        {subject && (
                          <div
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: subject.color }}
                          />
                        )}
                        <span className="font-medium text-sm">
                          {subject?.title}
                        </span>
                        <Badge variant="default" className="text-xs">
                          In Progress
                        </Badge>
                      </div>
                      {resource && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {resource.title}
                        </p>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      Started {formatRelativeTime(session.started_at)}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      )}

      {/* Completed sessions */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium">Completed Sessions</h3>
        {completedSessions.map((session) => {
          const subject = mockSubjects.find(
            (s) => s.id === session.subject_id
          )
          const resource = mockResources.find(
            (r) => r.id === session.resource_id
          )
          return (
            <Link key={session.id} href={`/sessions/${session.id}`}>
              <Card className="hover:border-primary/30 transition-colors">
                <CardContent className="flex items-center justify-between py-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {subject && (
                        <div
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: subject.color }}
                        />
                      )}
                      <span className="font-medium text-sm truncate">
                        {subject?.title}
                      </span>
                      {session.duration_minutes && (
                        <Badge variant="secondary" className="text-xs shrink-0">
                          {formatDuration(session.duration_minutes)}
                        </Badge>
                      )}
                    </div>
                    {resource && (
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">
                        {resource.title}
                      </p>
                    )}
                    {session.takeaways && (
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                        {session.takeaways}
                      </p>
                    )}
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    {session.confidence_rating && (
                      <span className="text-xs text-amber-500">
                        {"★".repeat(session.confidence_rating)}
                        {"☆".repeat(5 - session.confidence_rating)}
                      </span>
                    )}
                    <p className="text-xs text-muted-foreground">
                      {formatRelativeTime(session.started_at)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
