"use client"

import { usePathname } from "next/navigation"
import { navItems } from "./sidebar-nav-items"

export function AppHeader() {
  const pathname = usePathname()

  // Derive page title from current route
  const currentNav = navItems.find(
    (item) =>
      pathname === item.href ||
      (item.href !== "/dashboard" && pathname.startsWith(item.href))
  )
  const pageTitle = currentNav?.title ?? "Fomuse"

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 lg:px-8">
      {/* Spacer for mobile menu button */}
      <div className="lg:hidden w-10" />

      <h1 className="text-lg font-semibold">{pageTitle}</h1>

      <div className="flex-1" />
    </header>
  )
}
