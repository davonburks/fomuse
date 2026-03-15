"use client"

import { use } from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Play, Plus, ArrowLeft } from "lucide-react"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { mockSubjects, mockResources, mockSessions, mockNotes, mockSkillsWithProgress } from "@/lib/mock-data"
import { RESOURCE_TYPE_LABELS, SKILL_STATE_LABELS } from "@/lib/types/enums"
import { formatDuration } from "@/lib/utils/format-duration"
import { formatRelativeTime } from "@/lib/utils/format-date"
import { ResourceForm } from "@/components/subjects/resource-form"
import { SkillBadge } from "@/components/skills/skill-badge"
import type { CreateResourceInput } from "@/lib/validations/resources"
import { toast } from "sonner"

export default function SubjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const subject = mockSubjects.find((s) => s.id === id)
  const resources = mockResources.filter((r) => r.subject_id === id)
  const sessions = mockSessions.filter((s) => s.subject_id === id)
  const notes = mockNotes.filter((n) => n.subject_id === id)
  const skills = mockSkillsWithProgress.filter((s) => s.subject_id === id)
  const [resourceDialogOpen, setResourceDialogOpen] = useState(false)

  const totalMinutes = sessions
    .filter((s) => s.status === "completed")
    .reduce((sum, s) => sum + (s.duration_minutes ?? 0), 0)

  if (!subject) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Subject not found.</p>
        <Link href="/subjects">
          <Button variant="outline" className="mt-4">
            Back to Subjects
          </Button>
        </Link>
      </div>
    )
  }

  const handleCreateResource = (data: CreateResourceInput) => {
    // TODO: wire to Supabase
    console.log("Create resource:", data)
    setResourceDialogOpen(false)
    toast.success("Resource added")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Link href="/subjects">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div
              className="h-4 w-4 rounded-full"
              style={{ backgroundColor: subject.color }}
            />
            <h2 className="text-2xl font-bold">{subject.title}</h2>
          </div>
          {subject.description && (
            <p className="text-sm text-muted-foreground ml-14">
              {subject.description}
            </p>
          )}
        </div>
        <Link href={`/sessions?subject=${id}`}>
          <Button>
            <Play className="h-4 w-4 mr-1" />
            Start Session
          </Button>
        </Link>
      </div>

      {/* Stats bar */}
      <div className="flex gap-4 text-sm">
        <div>
          <span className="text-muted-foreground">Study time: </span>
          <span className="font-medium">{formatDuration(totalMinutes)}</span>
        </div>
        <Separator orientation="vertical" className="h-5" />
        <div>
          <span className="text-muted-foreground">Sessions: </span>
          <span className="font-medium">{sessions.length}</span>
        </div>
        <Separator orientation="vertical" className="h-5" />
        <div>
          <span className="text-muted-foreground">Resources: </span>
          <span className="font-medium">{resources.length}</span>
        </div>
        <Separator orientation="vertical" className="h-5" />
        <div>
          <span className="text-muted-foreground">Skills: </span>
          <span className="font-medium">{skills.length}</span>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="resources">
        <TabsList>
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>

        {/* Resources Tab */}
        <TabsContent value="resources" className="space-y-4">
          <div className="flex justify-end">
            <Dialog open={resourceDialogOpen} onOpenChange={setResourceDialogOpen}>
              <DialogTrigger render={<Button size="sm" variant="outline" />}>
                <Plus className="h-4 w-4 mr-1" />
                Add Resource
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Resource</DialogTitle>
                  <DialogDescription>
                    Add a learning resource to {subject.title}.
                  </DialogDescription>
                </DialogHeader>
                <ResourceForm
                  subjectId={id}
                  onSubmit={handleCreateResource}
                  onCancel={() => setResourceDialogOpen(false)}
                />
              </DialogContent>
            </Dialog>
          </div>
          {resources.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No resources yet. Add your first resource to get started.
            </p>
          ) : (
            <div className="space-y-3">
              {resources.map((resource) => (
                <Link
                  key={resource.id}
                  href={`/subjects/${id}/resources/${resource.id}`}
                >
                  <Card className="hover:border-primary/30 transition-colors">
                    <CardContent className="flex items-center justify-between py-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm truncate">
                            {resource.title}
                          </span>
                          <Badge variant="secondary" className="text-xs shrink-0">
                            {RESOURCE_TYPE_LABELS[resource.resource_type]}
                          </Badge>
                          {resource.is_completed && (
                            <Badge variant="default" className="text-xs shrink-0">
                              Done
                            </Badge>
                          )}
                        </div>
                        {resource.author && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            by {resource.author}
                          </p>
                        )}
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <span className="text-sm font-medium">
                          {resource.progress_percent}%
                        </span>
                        {resource.current_position && (
                          <p className="text-xs text-muted-foreground">
                            {resource.current_position}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Skills Tab */}
        <TabsContent value="skills" className="space-y-4">
          {skills.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No skills defined yet.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {skills.map((skill) => (
                <Card key={skill.id}>
                  <CardContent className="py-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{skill.name}</span>
                      <SkillBadge state={skill.progress?.state ?? "not_started"} />
                    </div>
                    {skill.description && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {skill.description}
                      </p>
                    )}
                    {skill.progress?.last_practiced_at && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Last practiced{" "}
                        {formatRelativeTime(skill.progress.last_practiced_at)}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Sessions Tab */}
        <TabsContent value="sessions" className="space-y-3">
          {sessions.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No sessions yet.
            </p>
          ) : (
            sessions.map((session) => (
              <Card key={session.id}>
                <CardContent className="flex items-center justify-between py-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          session.status === "in_progress"
                            ? "default"
                            : "secondary"
                        }
                        className="text-xs"
                      >
                        {session.status === "in_progress"
                          ? "In Progress"
                          : "Completed"}
                      </Badge>
                      {session.duration_minutes && (
                        <span className="text-sm">
                          {formatDuration(session.duration_minutes)}
                        </span>
                      )}
                    </div>
                    {session.takeaways && (
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                        {session.takeaways}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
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
            ))
          )}
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes" className="space-y-3">
          {notes.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No notes yet.
            </p>
          ) : (
            notes.map((note) => (
              <Card key={note.id}>
                <CardContent className="py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge
                          variant="secondary"
                          className="text-xs shrink-0"
                        >
                          {note.note_type}
                        </Badge>
                        {note.is_pinned && (
                          <span className="text-xs text-amber-500">Pinned</span>
                        )}
                      </div>
                      <p className="text-sm">{note.content}</p>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {formatRelativeTime(note.created_at)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
