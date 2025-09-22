"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageSquare, Clock, CheckCircle, Plus } from "lucide-react"
import { toast } from "sonner"
import { useSelector } from "react-redux"
import type { RootState } from "@/store"
import axios from "axios"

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

interface Complaint {
  id: number
  subject: string
  message: string
  status: "sent" | "open_in" | "in_progress" | "resolved"
  created_at: string
  resolved_at?: string
  response?: string
}

interface ViewComplaintsDialogProps {
  isOpen: boolean
  onClose: () => void
  customer: Customer
}

export function ViewComplaintsDialog({ isOpen, onClose, customer }: ViewComplaintsDialogProps) {
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null)
  const [response, setResponse] = useState("")
  const [isResponding, setIsResponding] = useState(false)

  const fetchComplaints = () => {
    setIsLoading(true)
    
    axios.get(`${apiUrl}/api/v1/complaints/customer/${customer.id}`, {
        withCredentials: true,
        headers: { Authorization: `Bearer ${accessToken}` }
    })
      .then((response) => {
        setComplaints(response.data)
      })
      .catch((err) => {
        toast.error("Failed to fetch complaints")
        console.error("Error fetching complaints:", err)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  const handleRespondToComplaint = async (complaintId: number) => {
    if (!response.trim()) {
      toast.error("Please enter a response")
      return
    }

    setIsResponding(true)
    const toastId = toast.loading("Sending response...")

    try {
      // Replace with actual API call
      // await axios.post(`${apiUrl}/api/v1/complaints/${complaintId}/respond`, {
      //   response: response
      // }, {
      //   withCredentials: true,
      //   headers: { Authorization: `Bearer ${accessToken}` }
      // })

      // Mock success
      setTimeout(() => {
        toast.success("Response sent successfully!", { id: toastId })
        setResponse("")
        setSelectedComplaint(null)
        fetchComplaints()
        setIsResponding(false)
      }, 1000)
    } catch (error) {
      toast.error("Failed to send response", { id: toastId })
      console.error("Error responding to complaint:", error)
      setIsResponding(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
      case "resolved":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      case "medium":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400"
      case "low":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  useEffect(() => {
    if (isOpen) {
      fetchComplaints()
    }
  }, [isOpen])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Customer Complaints - {customer.full_name}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center space-y-2">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="text-sm text-muted-foreground">Loading complaints...</p>
              </div>
            </div>
          ) : complaints.length === 0 ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center space-y-2">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                <h3 className="text-lg font-medium">No Complaints</h3>
                <p className="text-sm text-muted-foreground">This customer has no complaints on record.</p>
              </div>
            </div>
          ) : (
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-4">
                {complaints.map((complaint) => (
                  <Card key={complaint.id} className="border-l-4 border-l-primary">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-base font-medium">{complaint.subject}</CardTitle>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatDate(complaint.created_at)}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground leading-relaxed">{complaint.message}</p>

                      {complaint.response && (
                        <>
                          <Separator />
                          <div className="bg-muted/50 p-3 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span className="text-sm font-medium">Admin Response</span>
                              {complaint.resolved_at && (
                                <span className="text-xs text-muted-foreground">
                                  • {formatDate(complaint.resolved_at)}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{complaint.response}</p>
                          </div>
                        </>
                      )}

                      {complaint.status !== "resolved" && (
                        <>
                          <Separator />
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <Plus className="h-4 w-4" />
                              <span className="text-sm font-medium">Respond to Complaint</span>
                            </div>
                            <Textarea
                              placeholder="Enter your response to this complaint..."
                              value={selectedComplaint?.id === complaint.id ? response : ""}
                              onChange={(e) => {
                                setResponse(e.target.value)
                                setSelectedComplaint(complaint)
                              }}
                              className="min-h-[80px] resize-none"
                            />
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedComplaint(null)
                                  setResponse("")
                                }}
                              >
                                Cancel
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleRespondToComplaint(complaint.id)}
                                disabled={isResponding || !response.trim()}
                              >
                                {isResponding ? "Sending..." : "Send Response"}
                              </Button>
                            </div>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}