"use client"

import { useState, useEffect } from "react"
import { formatTimer } from "@/lib/utils/format-duration"

interface SessionTimerProps {
  startedAt: string
  isRunning: boolean
}

export function SessionTimer({ startedAt, isRunning }: SessionTimerProps) {
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    const start = new Date(startedAt).getTime()
    setElapsed(Math.floor((Date.now() - start) / 1000))

    if (!isRunning) return

    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - start) / 1000))
    }, 1000)

    return () => clearInterval(interval)
  }, [startedAt, isRunning])

  return (
    <div className="text-center">
      <p className="text-4xl font-mono font-bold tabular-nums">
        {formatTimer(elapsed)}
      </p>
      <p className="text-sm text-muted-foreground mt-1">
        {isRunning ? "Session in progress" : "Session ended"}
      </p>
    </div>
  )
}
