"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Clock, Flame, AlertCircle } from "lucide-react"
import { formatDuration } from "@/lib/utils/format-duration"

interface StatsOverviewProps {
  totalSubjects: number
  totalStudyMinutes: number
  sessionsThisWeek: number
  reviewItemsPending: number
}

export function StatsOverview({
  totalSubjects,
  totalStudyMinutes,
  sessionsThisWeek,
  reviewItemsPending,
}: StatsOverviewProps) {
  const stats = [
    {
      title: "Subjects",
      value: totalSubjects.toString(),
      icon: BookOpen,
      description: "Active subjects",
    },
    {
      title: "Study Time",
      value: formatDuration(totalStudyMinutes),
      icon: Clock,
      description: "Total tracked",
    },
    {
      title: "This Week",
      value: sessionsThisWeek.toString(),
      icon: Flame,
      description: "Sessions completed",
    },
    {
      title: "To Review",
      value: reviewItemsPending.toString(),
      icon: AlertCircle,
      description: "Items pending",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
