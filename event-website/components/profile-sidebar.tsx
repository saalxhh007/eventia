"use client"

import type React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { User, MessageSquare, Calendar, Star, Mail, LogOut, Settings } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSelector } from "react-redux"
import { RootState } from "@/store"
import { logout } from "@/store/slices/auth.slice"

interface ProfileSidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function ProfileSidebar({ className }: ProfileSidebarProps) {
  const user = useSelector((state: RootState) => state.auth.user)
  const pathname = usePathname()

  const navigationItems = [
    {
      title: "Profile",
      href: "/profile",
      icon: User,
    },
    {
      title: "Messages",
      href: "/profile/messages",
      icon: Mail,
    },
    {
      title: "My Bookings",
      href: "/profile/my-bookings",
      icon: Calendar,
    },
    {
      title: "My Complaints",
      href: "/profile/my-complaints",
      icon: MessageSquare,
    },
    {
      title: "My Reviews",
      href: "/profile/my-reviews",
      icon: Star,
    },
    {
      title: "Settings",
      href: "/profile/settings",
      icon: Settings,
    },
  ]

  return (
    <div className={cn("pb-12 min-h-screen", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="mb-2 px-4 text-lg font-semibold tracking-tight">Profile</div>
          <div className="space-y-1">
            {navigationItems.map((item) => (
              <Button
                key={item.href}
                variant={pathname === item.href ? "secondary" : "ghost"}
                className="w-full justify-start"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.title}
                </Link>
              </Button>
            ))}
          </div>
        </div>
        <div className="px-3 py-2">
          <div className="space-y-1">
            <Button variant="ghost" className="w-full justify-start" asChild>
              <Link href="/managing">
                <User className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Link>
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-destructive hover:text-destructive"
              onClick={() => logout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}