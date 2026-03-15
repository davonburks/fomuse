import {
  LayoutDashboard,
  BookOpen,
  Clock,
  StickyNote,
  RefreshCw,
  Settings,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  title: string
  href: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Subjects", href: "/subjects", icon: BookOpen },
  { title: "Sessions", href: "/sessions", icon: Clock },
  { title: "Notes", href: "/notes", icon: StickyNote },
  { title: "Review", href: "/review", icon: RefreshCw },
  { title: "Settings", href: "/settings", icon: Settings },
]
