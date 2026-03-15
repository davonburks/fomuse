"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { CheckCircle, Circle, AlertTriangle } from "lucide-react"
import { mockReviewItems, mockSubjects } from "@/lib/mock-data"
import { formatDate } from "@/lib/utils/format-date"
import { cn } from "@/lib/utils"

const PRIORITY_LABELS = ["Low", "Medium", "High", "Urgent"]
const PRIORITY_COLORS = [
  "text-muted-foreground",
  "text-blue-600 dark:text-blue-400",
  "text-amber-600 dark:text-amber-400",
  "text-red-600 dark:text-red-400",
]

export default function ReviewPage() {
  const [items, setItems] = useState(mockReviewItems)
  const [filterSubject, setFilterSubject] = useState<string>("all")
  const [showResolved, setShowResolved] = useState(false)

  let filtered = items
  if (filterSubject !== "all") {
    filtered = filtered.filter((i) => i.subject_id === filterSubject)
  }
  if (!showResolved) {
    filtered = filtered.filter((i) => !i.is_resolved)
  }

  const pendingCount = items.filter((i) => !i.is_resolved).length
  const overdueCount = items.filter(
    (i) => !i.is_resolved && i.due_date && new Date(i.due_date) < new Date()
  ).length

  const toggleResolved = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, is_resolved: !item.is_resolved } : item
      )
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="flex gap-4 text-sm">
        <span>
          <strong>{pendingCount}</strong> pending
        </span>
        {overdueCount > 0 && (
          <span className="flex items-center gap-1 text-destructive">
            <AlertTriangle className="h-3 w-3" />
            <strong>{overdueCount}</strong> overdue
          </span>
        )}
      </div>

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

        <Button
          variant={showResolved ? "secondary" : "outline"}
          size="sm"
          onClick={() => setShowResolved(!showResolved)}
        >
          {showResolved ? "Hide resolved" : "Show resolved"}
        </Button>
      </div>

      {/* Items */}
      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          {pendingCount === 0
            ? "All caught up! No items to review."
            : "No matching items."}
        </p>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const subject = mockSubjects.find(
              (s) => s.id === item.subject_id
            )
            const isOverdue =
              !item.is_resolved &&
              item.due_date &&
              new Date(item.due_date) < new Date()

            return (
              <Card
                key={item.id}
                className={cn(
                  item.is_resolved && "opacity-60",
                  isOverdue && "border-destructive/30"
                )}
              >
                <CardContent className="flex items-start gap-3 py-3">
                  <button
                    onClick={() => toggleResolved(item.id)}
                    className="mt-0.5 shrink-0"
                  >
                    {item.is_resolved ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "font-medium text-sm",
                          item.is_resolved && "line-through"
                        )}
                      >
                        {item.title}
                      </span>
                      <span
                        className={cn(
                          "text-xs",
                          PRIORITY_COLORS[item.priority]
                        )}
                      >
                        {PRIORITY_LABELS[item.priority]}
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {item.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      {subject && (
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <span
                            className="h-2 w-2 rounded-full inline-block"
                            style={{ backgroundColor: subject.color }}
                          />
                          {subject.title}
                        </span>
                      )}
                      {item.due_date && (
                        <Badge
                          variant={isOverdue ? "destructive" : "secondary"}
                          className="text-xs"
                        >
                          Due {formatDate(item.due_date)}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
