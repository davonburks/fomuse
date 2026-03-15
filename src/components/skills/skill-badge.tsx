"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { SkillState } from "@/lib/types/enums"
import { SKILL_STATE_LABELS } from "@/lib/types/enums"

const stateColors: Record<SkillState, string> = {
  not_started: "bg-muted text-muted-foreground",
  exposed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  practicing: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  shaky: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  confident: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  needs_review: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
}

interface SkillBadgeProps {
  state: SkillState
  className?: string
}

export function SkillBadge({ state, className }: SkillBadgeProps) {
  return (
    <Badge
      variant="secondary"
      className={cn("text-xs", stateColors[state], className)}
    >
      {SKILL_STATE_LABELS[state]}
    </Badge>
  )
}
