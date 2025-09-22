"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Users, CreditCard, FileText } from "lucide-react"
import { toast } from "sonner"
import axios from "axios"
import { useSelector } from "react-redux"
import { RootState } from "@/store"

interface Location {
  id: number
  name: string
  price: number
  capacity: number
}

interface BookingFormProps {
  location: Location
}

interface BookingData {
  event_date: string
  attendances: number
  payment_method: string
  notes: string
}

export default function BookingForm({ location }: BookingFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<BookingData>({
    event_date: "",
    attendances: 1,
    payment_method: "",
    notes: "",
  })
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

  const handleInputChange = (field: keyof BookingData, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    if (!formData.event_date || !formData.payment_method || formData.attendances < 1) {
      toast.error("Please fill in all required fields.")
      return
    }

    if (formData.attendances > location.capacity) {
      toast.error(`Maximum capacity is ${location.capacity} guests.`)
      return
    }
    
    axios.post(`${apiUrl}/api/v1/bookings`, { Data: {...formData, venue_id: location.id} },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      }
    )
      .then((response) => {
        toast.success(`Your reservation for ${location.name} has been submitted successfully.`)
        router.push("/")
      })
      .catch((err) => {
        toast.error("There was an error processing your booking. Please try again.")
      })
      .finally(() => {
        setIsSubmitting(false)
      })
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl text-[#2C3E50] flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Booking Details
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Event Date */}
          <div className="space-y-2">
            <Label htmlFor="event_date" className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#A6C5E5]" />
              Event Date *
            </Label>
            <Input
              id="event_date"
              type="date"
              value={formData.event_date}
              onChange={(e) => handleInputChange("event_date", e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              required
              className="w-full"
            />
          </div>

          {/* Number of Attendees */}
          <div className="space-y-2">
            <Label htmlFor="attendances" className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#A6C5E5]" />
              Number of Attendees *
            </Label>
            <Input
              id="attendances"
              type="number"
              min="1"
              max={location.capacity}
              value={formData.attendances}
              onChange={(e) => handleInputChange("attendances", Number.parseInt(e.target.value) || 1)}
              required
              className="w-full"
            />
            <p className="text-xs text-gray-500">Maximum capacity: {location.capacity} guests</p>
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#A6C5E5]" />
              Payment Method *
            </Label>
            <Select
              value={formData.payment_method}
              onValueChange={(value) => handleInputChange("payment_method", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cash">Cash Payment</SelectItem>
                <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                <SelectItem value="ccp_payment">CCP Payment</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              placeholder="Any special requirements or additional information..."
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              rows={4}
              className="w-full resize-none"
            />
          </div>

          {/* Price Summary */}
          <div className="bg-gray-50 p-4 rounded-lg space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Venue Price:</span>
              <span className="font-semibold">{location.price} DA</span>
            </div>
            <div className="flex justify-between items-center text-lg font-bold text-[#2C3E50] border-t pt-2">
              <span>Total Amount:</span>
              <span>{location.price} DA</span>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#A6C5E5] hover:bg-[#0d5298] hover:text-[#F6F4EF] transition-all duration-300 ease-in-out"
          >
            {isSubmitting ? "Processing..." : "Confirm Booking"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
