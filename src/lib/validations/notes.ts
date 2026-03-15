import { z } from "zod/v4"
import { NOTE_TYPES } from "@/lib/types/enums"

export const createNoteSchema = z.object({
  subject_id: z.string().uuid(),
  resource_id: z.string().uuid().optional(),
  session_id: z.string().uuid().optional(),
  note_type: z.enum(NOTE_TYPES),
  content: z.string().min(1, "Note content is required").max(10000),
  position_ref: z.string().max(200).optional(),
})

export const updateNoteSchema = createNoteSchema.partial().extend({
  is_pinned: z.boolean().optional(),
})

export type CreateNoteInput = z.infer<typeof createNoteSchema>
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>
