import { ProfileSidebar } from "@/components/profile-sidebar"
import type React from "react"

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
      <div className="flex h-screen bg-background">
        <div className="w-64 bg-sidebar border-r border-sidebar-border">
          <ProfileSidebar />
        </div>
        <div className="flex-1 overflow-auto">{children}</div>
      </div>
  )
}