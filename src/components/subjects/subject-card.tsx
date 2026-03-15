"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { SubjectWithStats } from "@/lib/types/entities"
import { formatDuration } from "@/lib/utils/format-duration"
import { formatRelativeTime } from "@/lib/utils/format-date"

interface SubjectCardProps {
  subject: SubjectWithStats
}

export function SubjectCard({ subject }: SubjectCardProps) {
  return (
    <Link href={`/subjects/${subject.id}`}>
      <Card className="hover:border-primary/30 transition-colors h-full">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full shrink-0"
                style={{ backgroundColor: subject.color }}
              />
              <CardTitle className="text-base">{subject.title}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {subject.description && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {subject.description}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs">
              {subject.resource_count} resources
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {subject.skill_count} skills
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {formatDuration(subject.total_study_minutes)}
            </Badge>
          </div>
          {subject.last_studied_at && (
            <p className="text-xs text-muted-foreground">
              Last studied {formatRelativeTime(subject.last_studied_at)}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
