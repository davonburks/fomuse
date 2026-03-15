import { z } from "zod/v4"
import { RESOURCE_TYPES } from "@/lib/types/enums"

export const createResourceSchema = z.object({
  subject_id: z.string().uuid(),
  title: z.string().min(1, "Title is required").max(300),
  url: z.url("Invalid URL").optional().or(z.literal("")),
  resource_type: z.enum(RESOURCE_TYPES),
  author: z.string().max(200).optional(),
  estimated_duration_minutes: z.number().int().positive().optional(),
})

export const updateResourceSchema = createResourceSchema.partial().extend({
  progress_percent: z.number().int().min(0).max(100).optional(),
  current_position: z.string().max(200).optional(),
  is_completed: z.boolean().optional(),
})

export type CreateResourceInput = z.infer<typeof createResourceSchema>
export type UpdateResourceInput = z.infer<typeof updateResourceSchema>
