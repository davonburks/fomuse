import { z } from "zod/v4"

export const startSessionSchema = z.object({
  subject_id: z.string().uuid(),
  resource_id: z.string().uuid().optional(),
})

export const endSessionSchema = z.object({
  confidence_rating: z.number().int().min(1).max(5),
  focus_rating: z.number().int().min(1).max(5),
  takeaways: z.string().max(5000).optional(),
  position_bookmark: z.string().max(200).optional(),
})

export type StartSessionInput = z.infer<typeof startSessionSchema>
export type EndSessionInput = z.infer<typeof endSessionSchema>
