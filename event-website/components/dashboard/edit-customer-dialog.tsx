"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import axios from "axios"
import { useSelector } from "react-redux"
import type { RootState } from "@/store"

interface Customer {
  id: number
  full_name: string
  email: string
  phone: string
  dateOfBirth: string
  address: string
  state: string
  district: string
  municipality: string
  preferences: string[]
  avatar: string
  created_at: string
  bookings: number
}

interface EditCustomerDialogProps {
  isOpen: boolean
  onClose: () => void
  customer: Customer
  onUpdate: () => void
}

export function EditCustomerDialog({ isOpen, onClose, customer, onUpdate }: EditCustomerDialogProps) {
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

  const [formData, setFormData] = useState({
    full_name: customer.full_name || "",
    email: customer.email || "",
    phone: customer.phone || "",
    dateOfBirth: customer.dateOfBirth || "",
    address: customer.address || "",
    state: customer.state || "",
    district: customer.district || "",
    municipality: customer.municipality || "",
  })

  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
      const { dateOfBirth, ...rest } = formData
      const formattedData = {
        ...rest,
        date_of_birth: new Date(dateOfBirth).toISOString()
    }
    const toastId = toast.loading("Updating customer...")
    axios.patch(`${apiUrl}/api/v1/users/${customer.id}`, {
        updatedData: formattedData
    }, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
    })
    .then(() => {
      toast.success("Customer updated successfully!", { id: toastId })
      onUpdate()
      onClose()
    })
    .catch((err) => { 
      toast.error("Failed to update customer", { id: toastId })
        console.error("Error updating customer:", err)
    })
    .finally(() => {
        setIsLoading(false)
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Edit Customer Details</DialogTitle>
          <DialogDescription>Update the customer information below. All fields are required.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="full_name" className="text-sm font-medium">
                Full Name
              </Label>
              <Input
                id="full_name"
                value={formData.full_name}
                onChange={(e) => handleInputChange("full_name", e.target.value)}
                placeholder="Enter full name"
                className="w-full"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter email address"
                className="w-full"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">
                Phone
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="Enter phone number"
                className="w-full"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateOfBirth" className="text-sm font-medium">
                Date of Birth
              </Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="state" className="text-sm font-medium">
                State
              </Label>
              <Select value={formData.state} onValueChange={(value) => handleInputChange("state", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="province-1">Province 1</SelectItem>
                  <SelectItem value="province-2">Province 2</SelectItem>
                  <SelectItem value="bagmati">Bagmati</SelectItem>
                  <SelectItem value="gandaki">Gandaki</SelectItem>
                  <SelectItem value="lumbini">Lumbini</SelectItem>
                  <SelectItem value="karnali">Karnali</SelectItem>
                  <SelectItem value="sudurpashchim">Sudurpashchim</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="district" className="text-sm font-medium">
                District
              </Label>
              <Input
                id="district"
                value={formData.district}
                onChange={(e) => handleInputChange("district", e.target.value)}
                placeholder="Enter district"
                className="w-full"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="municipality" className="text-sm font-medium">
              Municipality
            </Label>
            <Input
              id="municipality"
              value={formData.municipality}
              onChange={(e) => handleInputChange("municipality", e.target.value)}
              placeholder="Enter municipality"
              className="w-full"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" className="text-sm font-medium">
              Address
            </Label>
            <Textarea
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              placeholder="Enter full address"
              className="w-full min-h-[80px] resize-none"
              required
            />
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
              {isLoading ? "Updating..." : "Update Customer"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}