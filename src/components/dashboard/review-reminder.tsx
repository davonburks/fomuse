"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, ArrowRight } from "lucide-react"
import type { ReviewItem, Subject } from "@/lib/types/entities"

interface ReviewReminderProps {
  reviewItems: ReviewItem[]
  subjects: Subject[]
}

export function ReviewReminder({ reviewItems, subjects }: ReviewReminderProps) {
  const pendingItems = reviewItems.filter((item) => !item.is_resolved)
  const overdueItems = pendingItems.filter(
    (item) => item.due_date && new Date(item.due_date) < new Date()
  )

  if (pendingItems.length === 0) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-amber-500" />
          Review Needed
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          You have <strong>{pendingItems.length}</strong> item
          {pendingItems.length !== 1 ? "s" : ""} to review
          {overdueItems.length > 0 && (
            <>, <span className="text-destructive">{overdueItems.length} overdue</span></>
          )}
          .
        </p>
        <div className="space-y-1">
          {pendingItems.slice(0, 3).map((item) => {
            const subject = subjects.find((s) => s.id === item.subject_id)
            return (
              <div key={item.id} className="flex items-center gap-2 text-sm">
                {subject && (
                  <div
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: subject.color }}
                  />
                )}
                <span className="truncate">{item.title}</span>
              </div>
            )
          })}
          {pendingItems.length > 3 && (
            <p className="text-xs text-muted-foreground">
              +{pendingItems.length - 3} more
            </p>
          )}
        </div>
        <Link href="/review">
          <Button variant="outline" size="sm" className="w-full">
            Review Now
            <ArrowRight className="ml-1 h-3 w-3" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
