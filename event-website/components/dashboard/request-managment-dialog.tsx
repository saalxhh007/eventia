"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useSelector } from "react-redux"
import type { RootState } from "@/store"
import axios from "axios"
import { toast } from "sonner"
import { CheckCircle, XCircle, Clock, MessageSquare } from "lucide-react"

interface RequestManagementDialogProps {
  isOpen: boolean
  onClose: () => void
  booking: any
  onRequestUpdated: () => void
}

export function RequestManagementDialog({ isOpen, onClose, booking, onRequestUpdated }: RequestManagementDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [response, setResponse] = useState("")
  const [selectedAction, setSelectedAction] = useState<"approve" | "reject" | "pending" | null>(null)

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

  const handleRequestAction = async (action: "approve" | "reject" | "pending") => {
    if (!response.trim() && action !== "approve") {
      toast.error("Please provide a response message")
      return
    }

    setIsLoading(true)
    try {
      const updateData = {
        status: action === "approve" ? "confirmed" : action === "reject" ? "cancelled" : "pending",
        // notes: [...(booking.notes || []), `${action.toUpperCase()}: ${response}`].filter((note) => note),
      }

      await axios.patch(`${apiUrl}/api/v1/bookings/venue-res/${booking.id}`, updateData, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      toast.success(`Booking request ${action}d successfully!`)
      onRequestUpdated()
      onClose()
    } catch (error) {
      toast.error(`Failed to ${action} booking request`)
      console.error(`Error ${action}ing booking request:`, error)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-50 text-green-700"
      case "pending":
        return "bg-yellow-50 text-yellow-700"
      case "cancelled":
        return "bg-red-50 text-red-700"
      default:
        return "bg-gray-50 text-gray-700"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Manage Booking Request #{booking?.id}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Booking Details */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Booking Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Customer:</span> {booking?.users?.full_name}
                </div>
                <div>
                  <span className="font-medium">Email:</span> {booking?.users?.email}
                </div>
                <div>
                  <span className="font-medium">Venue:</span> {booking?.venues?.name}
                </div>
                <div>
                  <span className="font-medium">Attendances:</span> {booking?.attendances}
                </div>
                <div>
                  <span className="font-medium">Date:</span> {new Date(booking?.created_at).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">Status:</span>
                  <Badge className={getStatusColor(booking?.status)}>
                    {getStatusIcon(booking?.status)}
                    {booking?.status}
                  </Badge>
                </div>
              </div>

              {/* {booking?.notes && booking.notes.length > 0 && (
                <div className="mt-4">
                  <span className="font-medium text-sm">Previous Notes:</span>
                  <div className="mt-2 space-y-1">
                    {booking.notes.map((note: string, index: number) => (
                      <div key={index} className="text-sm bg-gray-50 p-2 rounded text-gray-600">
                        {note}
                      </div>
                    ))}
                  </div>
                </div>
              )} */}
            </CardContent>
          </Card>

          {/* Response Section */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="response">Response Message</Label>
              <Textarea
                id="response"
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Add a message for the customer..."
                rows={3}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button
                onClick={() => handleRequestAction("approve")}
                disabled={isLoading}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                {isLoading ? "Processing..." : "Approve Request"}
              </Button>

              <Button
                onClick={() => handleRequestAction("reject")}
                disabled={isLoading || !response.trim()}
                variant="destructive"
              >
                <XCircle className="h-4 w-4 mr-2" />
                {isLoading ? "Processing..." : "Reject Request"}
              </Button>

              <Button
                onClick={() => handleRequestAction("pending")}
                disabled={isLoading || !response.trim()}
                variant="outline"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                {isLoading ? "Processing..." : "Request More Info"}
              </Button>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
