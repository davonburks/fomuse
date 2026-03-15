"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { SubjectWithStats } from "@/lib/types/entities"
import { formatDuration } from "@/lib/utils/format-duration"
import { formatRelativeTime } from "@/lib/utils/format-date"

interface SubjectSummaryListProps {
  subjects: SubjectWithStats[]
}

export function SubjectSummaryList({ subjects }: SubjectSummaryListProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Your Subjects</CardTitle>
          <Link
            href="/subjects"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            View all
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        {subjects.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No subjects yet. Create one to get started.
          </p>
        ) : (
          <div className="space-y-4">
            {subjects.map((subject) => (
              <Link
                key={subject.id}
                href={`/subjects/${subject.id}`}
                className="block rounded-lg p-2 -mx-2 hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: subject.color }}
                  />
                  <span className="text-sm font-medium">{subject.title}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{subject.resource_count} resources</span>
                  <span>{subject.skill_count} skills</span>
                  <span>{formatDuration(subject.total_study_minutes)}</span>
                </div>
                {subject.last_studied_at && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Last studied {formatRelativeTime(subject.last_studied_at)}
                  </p>
                )}
                {subject.total_study_minutes > 0 && (
                  <Progress
                    value={Math.min(
                      (subject.total_study_minutes / 600) * 100,
                      100
                    )}
                    className="mt-2 h-1"
                  />
                )}
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
