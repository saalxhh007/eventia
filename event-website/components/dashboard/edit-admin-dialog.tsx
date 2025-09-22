"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useSelector } from "react-redux"
import type { RootState } from "@/store"
import axios from "axios"
import { toast } from "sonner"
import { Loader2, User, Mail, Phone, Calendar, MapPin } from "lucide-react"

interface LocationAdmin {
  id: number
  full_name: string
  email: string
  phone: string
  dateOfBirth: string
  avatar: string
  created_at: string
  venues: Venue
}

interface Venue {
  name: string
  address: string
  status: string
}

interface EditAdminDialogProps {
  isOpen: boolean
  onClose: () => void
  admin: LocationAdmin
  onUpdate: () => void
}

export function EditAdminDialog({ isOpen, onClose, admin, onUpdate }: EditAdminDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    full_name: admin?.full_name || "",
    email: admin?.email || "",
    phone: admin?.phone || "",
    dateOfBirth: admin?.dateOfBirth || "",
  })

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const toastId = toast.loading("Updating admin details...")

      const response = await axios.put(`${apiUrl}/api/v1/users/${admin.id}`, formData, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      if (response.data.success) {
        toast.success("Admin updated successfully!", { id: toastId })
        onUpdate()
        onClose()
      } else {
        toast.error("Failed to update admin", { id: toastId })
      }
    } catch (error) {
      toast.error("Failed to update admin")
      console.error("Error updating admin:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <User className="h-5 w-5" />
            Edit Admin Details
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="full_name" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Full Name
              </Label>
              <Input
                id="full_name"
                value={formData.full_name}
                onChange={(e) => handleInputChange("full_name", e.target.value)}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Phone
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateOfBirth" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Date of Birth
              </Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Venue Information
            </Label>
            <div className="p-4 bg-muted/50 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Venue Name:</span>
                <span className="text-sm text-muted-foreground">{admin?.venues?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Address:</span>
                <span className="text-sm text-muted-foreground">{admin?.venues?.address}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Status:</span>
                <span
                  className={`text-sm px-2 py-1 rounded ${
                    admin?.venues?.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {admin?.venues?.status}
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Admin
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}