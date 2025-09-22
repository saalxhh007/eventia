"use client"

import { useEffect } from "react"
import { useSelector } from "react-redux"
import { RootState } from "@/store"
import { useRouter } from "next/navigation"
import { MessagingInterface } from "@/components/dashboard/messaging-interface"

export default function MessagingPage() {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const role = useSelector((state: RootState) => state.auth.role);
  const router = useRouter()
  useEffect(() => {
    if (!isAuthenticated || role !== 'website_admin') {
      router.push('/unauthorized')
    }
  }, [isAuthenticated, role, router])
  
  if (!isAuthenticated || role !== 'website_admin') {
    return null
  }
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Messagerie</h1>
      </div>
      <div className="grid gap-4">
        <MessagingInterface />
      </div>
    </div>
  )
}