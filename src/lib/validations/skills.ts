import { z } from "zod/v4"
import { SKILL_STATES } from "@/lib/types/enums"

export const createSkillSchema = z.object({
  subject_id: z.string().uuid(),
  name: z.string().min(1, "Skill name is required").max(100),
  description: z.string().max(500).optional(),
})

export const updateSkillProgressSchema = z.object({
  state: z.enum(SKILL_STATES),
  confidence_level: z.number().int().min(0).max(100).optional(),
  notes: z.string().max(2000).optional(),
})

export type CreateSkillInput = z.infer<typeof createSkillSchema>
export type UpdateSkillProgressInput = z.infer<typeof updateSkillProgressSchema>
