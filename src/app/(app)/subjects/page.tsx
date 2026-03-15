"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Plus } from "lucide-react"
import { SubjectCard } from "@/components/subjects/subject-card"
import { SubjectForm } from "@/components/subjects/subject-form"
import { useSubjects } from "@/lib/hooks/use-subjects"
import type { CreateSubjectInput } from "@/lib/validations/subjects"
import { toast } from "sonner"

export default function SubjectsPage() {
  const { subjectsWithStats, createSubject } = useSubjects()
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleCreate = (data: CreateSubjectInput) => {
    createSubject(data)
    setDialogOpen(false)
    toast.success("Subject created")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            {subjectsWithStats.length} subject
            {subjectsWithStats.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button size="sm" />}>
            <Plus className="h-4 w-4 mr-1" />
            New Subject
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Subject</DialogTitle>
              <DialogDescription>
                Add a new subject to track your learning.
              </DialogDescription>
            </DialogHeader>
            <SubjectForm
              onSubmit={handleCreate}
              onCancel={() => setDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {subjectsWithStats.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-muted-foreground mb-4">
            No subjects yet. Create your first subject to start tracking your
            learning.
          </p>
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Create First Subject
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjectsWithStats.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      )}
    </div>
  )
}
