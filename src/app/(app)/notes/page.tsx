"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Pin } from "lucide-react"
import { mockNotes, mockSubjects, mockResources } from "@/lib/mock-data"
import { NOTE_TYPES, NOTE_TYPE_LABELS } from "@/lib/types/enums"
import { formatRelativeTime } from "@/lib/utils/format-date"
import { cn } from "@/lib/utils"

const NOTE_TYPE_COLORS: Record<string, string> = {
  confusion: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  insight: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  question: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  takeaway: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  general: "",
}

export default function NotesPage() {
  const [filterSubject, setFilterSubject] = useState<string>("all")
  const [filterType, setFilterType] = useState<string>("all")

  let filteredNotes = [...mockNotes]
  if (filterSubject !== "all") {
    filteredNotes = filteredNotes.filter((n) => n.subject_id === filterSubject)
  }
  if (filterType !== "all") {
    filteredNotes = filteredNotes.filter((n) => n.note_type === filterType)
  }

  const pinnedNotes = filteredNotes.filter((n) => n.is_pinned)
  const unpinnedNotes = filteredNotes.filter((n) => !n.is_pinned)

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Select value={filterSubject} onValueChange={(v) => v && setFilterSubject(v)}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="All subjects" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All subjects</SelectItem>
            {mockSubjects.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {s.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filterType} onValueChange={(v) => v && setFilterType(v)}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="All types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            {NOTE_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {NOTE_TYPE_LABELS[type]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <span className="text-sm text-muted-foreground self-center">
          {filteredNotes.length} note{filteredNotes.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Pinned notes */}
      {pinnedNotes.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium flex items-center gap-1">
            <Pin className="h-3 w-3" />
            Pinned
          </h3>
          {pinnedNotes.map((note) => {
            const subject = mockSubjects.find((s) => s.id === note.subject_id)
            const resource = note.resource_id
              ? mockResources.find((r) => r.id === note.resource_id)
              : null
            return (
              <Card key={note.id} className="border-amber-200 dark:border-amber-900/50">
                <CardContent className="py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <Badge
                          variant="secondary"
                          className={cn("text-xs", NOTE_TYPE_COLORS[note.note_type])}
                        >
                          {NOTE_TYPE_LABELS[note.note_type]}
                        </Badge>
                        {subject && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <span
                              className="h-2 w-2 rounded-full inline-block"
                              style={{ backgroundColor: subject.color }}
                            />
                            {subject.title}
                          </span>
                        )}
                        {resource && (
                          <span className="text-xs text-muted-foreground">
                            {resource.title}
                          </span>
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
            )
          })}
        </div>
      )}

      {/* All notes */}
      <div className="space-y-3">
        {pinnedNotes.length > 0 && (
          <h3 className="text-sm font-medium">All Notes</h3>
        )}
        {unpinnedNotes.length === 0 && pinnedNotes.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No notes yet. Notes will appear here as you take them during study sessions.
          </p>
        ) : (
          unpinnedNotes.map((note) => {
            const subject = mockSubjects.find((s) => s.id === note.subject_id)
            const resource = note.resource_id
              ? mockResources.find((r) => r.id === note.resource_id)
              : null
            return (
              <Card key={note.id}>
                <CardContent className="py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <Badge
                          variant="secondary"
                          className={cn("text-xs", NOTE_TYPE_COLORS[note.note_type])}
                        >
                          {NOTE_TYPE_LABELS[note.note_type]}
                        </Badge>
                        {subject && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <span
                              className="h-2 w-2 rounded-full inline-block"
                              style={{ backgroundColor: subject.color }}
                            />
                            {subject.title}
                          </span>
                        )}
                        {resource && (
                          <span className="text-xs text-muted-foreground">
                            {resource.title}
                          </span>
                        )}
                      </div>
                      <p className="text-sm">{note.content}</p>
                      {note.position_ref && (
                        <p className="text-xs text-muted-foreground mt-1">
                          at {note.position_ref}
                        </p>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {formatRelativeTime(note.created_at)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
