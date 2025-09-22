"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  BarChart3,
  Calendar,
  ClipboardList,
  FileText,
  HelpCircle,
  LayoutDashboard,
  Library,
  MessageSquare,
  Settings,
  Users,
  Briefcase,
  BookOpen,
  Lightbulb,
  MessageCircle,
  PersonStanding,
  Coins,
  ChartNoAxesColumn,
  MapPinHouse,
  LucideUserCog,
  Podcast,
} from "lucide-react"

export function DashboardNav() {
  const pathname = usePathname()

  const routes = [
    {
      href: "/managing/website-admin/bookings",
      icon: Library,
      title: "Bookings",
    },
    {
      href: "/managing/website-admin/revenues",
      icon: Coins,
      title: "Revenues",
    },
    {
      href: "/managing/website-admin/comissions",
      icon: ChartNoAxesColumn,
      title: "Comissions",
    },
    {
      href: "/managing/website-admin/venues",
      icon: MapPinHouse,
      title: "Venues",
    },
    {
      href: "/managing/website-admin/customers",
      icon: PersonStanding,
      title: "Customers",
    },
    {
      href: "/managing/website-admin/venues-admin",
      icon: LucideUserCog,
      title: "Venues Admin",
    },
    {
      href: "/managing/website-admin/messages",
      icon: MessageCircle,
      title: "Messages",
    }
  ]

  return (
    <nav className="grid items-start gap-2">
      {routes.map((route) => (
        <Link key={route.href} href={route.href}>
          <span
            className={cn(
              "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-primary-50 hover:text-primary-600 transition-all",
              pathname === route.href ? "bg-primary-50 text-primary-600" : "text-gray-600",
            )}
          >
            <route.icon className="mr-2 h-4 w-4" />
            <span>{route.title}</span>
          </span>
        </Link>
      ))}
    </nav>
  )
}