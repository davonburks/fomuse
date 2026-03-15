import { AppSidebar } from "@/components/layout/app-sidebar"
import { AppHeader } from "@/components/layout/app-header"

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // TODO: Add auth check here when Supabase is connected
  // For now, render the app shell directly

  return (
    <div className="min-h-screen">
      <AppSidebar />
      <div className="lg:pl-64">
        <AppHeader />
        <main className="p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
