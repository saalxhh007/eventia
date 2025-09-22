"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { Mail, Phone, MessageSquare, User, MapPin, Calendar } from "lucide-react"

interface ContactCustomerDialogProps {
  isOpen: boolean
  onClose: () => void
  booking: any
}

export function ContactCustomerDialog({ isOpen, onClose, booking }: ContactCustomerDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [contactMethod, setContactMethod] = useState<"email" | "sms" | "call">("email")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")

  const handleSendMessage = async () => {
    if (!message.trim()) {
      toast.error("Please enter a message")
      return
    }

    if (contactMethod === "email" && !subject.trim()) {
      toast.error("Please enter a subject for the email")
      return
    }

    setIsLoading(true)

    try {
      // Simulate API call for sending message
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast.success(
        `${contactMethod === "email" ? "Email" : contactMethod === "sms" ? "SMS" : "Call request"} sent successfully!`,
      )

      // Reset form
      setSubject("")
      setMessage("")
      onClose()
    } catch (error) {
      toast.error("Failed to send message")
      console.error("Error sending message:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getContactMethodIcon = (method: string) => {
    switch (method) {
      case "email":
        return <Mail className="h-4 w-4" />
      case "sms":
        return <MessageSquare className="h-4 w-4" />
      case "call":
        return <Phone className="h-4 w-4" />
      default:
        return <Mail className="h-4 w-4" />
    }
  }

  const getMessagePlaceholder = () => {
    switch (contactMethod) {
      case "email":
        return (
          "Dear " +
          booking?.users?.full_name +
          ",\n\nI hope this email finds you well. I'm reaching out regarding your booking..."
        )
      case "sms":
        return "Hi " + booking?.users?.full_name + ", this is regarding your booking #" + booking?.id + "..."
      case "call":
        return "Notes for the call with " + booking?.users?.full_name + "..."
      default:
        return "Enter your message here..."
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Contact Customer</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Customer Information */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="h-5 w-5" />
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Name:</span> {booking?.users?.full_name}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Email:</span> {booking?.users?.email}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Venue:</span> {booking?.venues?.name}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Booking Date:</span>{" "}
                  {new Date(booking?.created_at).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">Booking ID:</span>
                  <Badge variant="outline">#{booking?.id}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Method Selection */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Contact Method</Label>
              <Select
                value={contactMethod}
                onValueChange={(value: "email" | "sms" | "call") => setContactMethod(value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="email">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email
                    </div>
                  </SelectItem>
                  <SelectItem value="sms">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      SMS
                    </div>
                  </SelectItem>
                  <SelectItem value="call">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Phone Call
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Subject field for email */}
            {contactMethod === "email" && (
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enter email subject..."
                />
              </div>
            )}

            {/* Message field */}
            <div className="space-y-2">
              <Label htmlFor="message">{contactMethod === "call" ? "Call Notes" : "Message"}</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={getMessagePlaceholder()}
                rows={6}
                className="resize-none"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSendMessage} disabled={isLoading}>
              {getContactMethodIcon(contactMethod)}
              <span className="ml-2">
                {isLoading
                  ? "Sending..."
                  : contactMethod === "email"
                    ? "Send Email"
                    : contactMethod === "sms"
                      ? "Send SMS"
                      : "Schedule Call"}
              </span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}