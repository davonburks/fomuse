"use client"

import { cn } from "@/lib/utils"

interface ConfidenceRatingProps {
  value: number
  onChange: (value: number) => void
  label?: string
}

export function ConfidenceRating({
  value,
  onChange,
  label = "Confidence",
}: ConfidenceRatingProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            type="button"
            onClick={() => onChange(rating)}
            className={cn(
              "h-8 w-8 rounded-full border-2 text-sm font-medium transition-all",
              rating <= value
                ? "border-amber-500 bg-amber-500 text-white"
                : "border-muted hover:border-amber-300"
            )}
          >
            {rating}
          </button>
        ))}
      </div>
    </div>
  )
}
