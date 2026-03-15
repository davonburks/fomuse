"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { createResourceSchema, type CreateResourceInput } from "@/lib/validations/resources"
import { RESOURCE_TYPES, RESOURCE_TYPE_LABELS } from "@/lib/types/enums"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

interface ResourceFormProps {
  subjectId: string
  onSubmit: (data: CreateResourceInput) => void
  onCancel?: () => void
}

export function ResourceForm({ subjectId, onSubmit, onCancel }: ResourceFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateResourceInput>({
    resolver: zodResolver(createResourceSchema),
    defaultValues: {
      subject_id: subjectId,
      title: "",
      url: "",
      resource_type: "other",
    },
  })

  const resourceType = watch("resource_type")

  const handleUrlChange = (url: string) => {
    if (url.includes("youtube.com") || url.includes("youtu.be")) {
      if (url.includes("playlist")) {
        setValue("resource_type", "youtube_playlist")
      } else {
        setValue("resource_type", "youtube_video")
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="res-title">Title</Label>
        <Input
          id="res-title"
          placeholder="e.g., React Official Docs"
          {...register("title")}
        />
        {errors.title && (
          <p className="text-xs text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="res-url">URL (optional)</Label>
        <Input
          id="res-url"
          type="url"
          placeholder="https://..."
          {...register("url", {
            onChange: (e) => handleUrlChange(e.target.value),
          })}
        />
        {errors.url && (
          <p className="text-xs text-destructive">{errors.url.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Resource Type</Label>
        <Select
          value={resourceType}
          onValueChange={(val) => val && setValue("resource_type", val as CreateResourceInput["resource_type"])}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {RESOURCE_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {RESOURCE_TYPE_LABELS[type]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="res-author">Author (optional)</Label>
        <Input
          id="res-author"
          placeholder="e.g., Vercel"
          {...register("author")}
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit">Add Resource</Button>
      </div>
    </form>
  )
}
