"use client"

import Link from "next/link"
import { BookOpen, Clock, StickyNote, RefreshCw, ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ModeToggle } from "@/components/mode-toggle"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: BookOpen,
    title: "Track Subjects & Resources",
    description:
      "Organize what you're learning — courses, docs, videos, books — all in one place.",
  },
  {
    icon: Clock,
    title: "Log Study Sessions",
    description:
      "Track when you study, how long, and what you covered. Pick up where you left off.",
  },
  {
    icon: StickyNote,
    title: "Capture Notes & Confusion",
    description:
      "Log insights, questions, and confusion points as you learn. Pin what matters.",
  },
  {
    icon: RefreshCw,
    title: "Review & Retain",
    description:
      "Generate review items from your sessions. Know what still needs work.",
  },
]

const steps = [
  "Create a subject for what you're learning",
  "Add resources — videos, docs, courses, books",
  "Start a study session and track your time",
  "Log notes, confusion, and insights as you go",
  "End the session, rate your confidence",
  "Review what needs more work",
  "Come back and pick up where you left off",
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <span className="font-semibold">Fomuse</span>
        </div>
        <div className="flex items-center gap-3">
          <ModeToggle />
          <Link
            href="/auth/signin"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Sign In
          </Link>
          <Link
            href="/auth/signup"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-24 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Never lose your place.
          <br />
          <span className="text-muted-foreground">
            Never forget what you learned.
          </span>
        </h1>
        <p className="text-lg text-muted-foreground mt-6 max-w-xl mx-auto">
          Fomuse is a self-study continuity tool. Track your progress across
          YouTube, courses, docs, and books — all in one focused workspace.
        </p>
        <div className="flex justify-center gap-3 mt-8">
          <Link
            href="/auth/signup"
            className={cn(buttonVariants({ size: "lg" }))}
          >
            Start Tracking
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
          <Link
            href="/dashboard"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            See Demo
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10">
            Built for self-directed learners
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardContent className="pt-6">
                  <feature.icon className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-16 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-10">How it works</h2>
        <ol className="space-y-4">
          {steps.map((step, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                {i + 1}
              </span>
              <span className="text-sm pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Footer */}
      <footer className="border-t px-6 py-8 text-center text-sm text-muted-foreground">
        <div className="flex items-center justify-center gap-2">
          <BookOpen className="h-4 w-4" />
          <span>Fomuse</span>
        </div>
        <p className="mt-2">A self-study continuity tool.</p>
      </footer>
    </div>
  )
}
