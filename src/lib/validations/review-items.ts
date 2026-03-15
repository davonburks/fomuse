import { z } from "zod/v4"

export const createReviewItemSchema = z.object({
  subject_id: z.string().uuid(),
  skill_id: z.string().uuid().optional(),
  note_id: z.string().uuid().optional(),
  title: z.string().min(1, "Title is required").max(300),
  description: z.string().max(2000).optional(),
  priority: z.number().int().min(0).max(3).optional(),
  due_date: z.string().datetime().optional(),
})

export const updateReviewItemSchema = createReviewItemSchema.partial().extend({
  is_resolved: z.boolean().optional(),
})

export type CreateReviewItemInput = z.infer<typeof createReviewItemSchema>
export type UpdateReviewItemInput = z.infer<typeof updateReviewItemSchema>
