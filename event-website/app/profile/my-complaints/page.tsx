"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, MessageSquare, Clock, CheckCircle, AlertCircle, Plus, Edit } from "lucide-react"
import { useSelector } from "react-redux"
import { RootState } from "@/store"

export default function CustomerComplaintsPage() {
  const role = useSelector((state: RootState) => state.auth.role)

  // Show different content based on user role
  if (role !== "customer") {
    // This would redirect to admin complaint management
    return <div>Redirecting...</div>
  }

  const customerComplaints = [
    {
      id: "C001",
      title: "Audio equipment malfunction during event",
      booking: "BK003",
      event: "Anniversary Celebration",
      venue: "Historic Ballroom",
      submittedDate: "2024-02-15",
      status: "resolved",
      priority: "high",
      category: "Equipment",
      description:
        "The main microphone system failed during our anniversary speech, which was very disappointing for such an important moment.",
      response:
        "We sincerely apologize for this issue. We have replaced the faulty equipment and provided a partial refund as compensation. We've also implemented additional equipment checks to prevent future occurrences.",
      responseDate: "2024-02-16",
    },
    {
      id: "C002",
      title: "Parking availability issues",
      booking: "BK001",
      event: "Birthday Party",
      venue: "Garden Venue",
      submittedDate: "2024-03-26",
      status: "in-progress",
      priority: "medium",
      category: "Facilities",
      description:
        "There were not enough parking spaces for our guests, causing significant delays and frustration at the start of the party.",
      response:
        "Thank you for bringing this to our attention. We are currently reviewing our parking allocation process and will have a solution implemented within the next week.",
      responseDate: "2024-03-27",
    },
    {
      id: "C003",
      title: "Temperature control problems",
      booking: "BK002",
      event: "Corporate Meeting",
      venue: "Business Center",
      submittedDate: "2024-04-11",
      status: "open",
      priority: "low",
      category: "Facilities",
      description:
        "The meeting room was uncomfortably warm throughout our 8-hour session, making it difficult for attendees to focus.",
      response: null,
      responseDate: null,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-red-100 text-red-800"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return AlertCircle
      case "in-progress":
        return Clock
      case "resolved":
        return CheckCircle
      default:
        return MessageSquare
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Complaints</h1>
          <p className="text-muted-foreground mt-1">Track and manage your complaints and feedback</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Submit Complaint
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Complaints</CardTitle>
            <MessageSquare className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">3</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Open</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">1</div>
            <p className="text-xs text-muted-foreground">Awaiting response</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">1</div>
            <p className="text-xs text-muted-foreground">Being addressed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Resolved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">1</div>
            <p className="text-xs text-muted-foreground">Successfully resolved</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Complaints</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {/* Filters and Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search complaints..." className="pl-10" />
                </div>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Submit New Complaint */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Submit New Complaint
              </CardTitle>
              <CardDescription>Report an issue with your booking or venue experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Related Booking</label>
                  <select className="w-full mt-1 p-2 border border-border rounded-md">
                    <option>Select a booking...</option>
                    <option>BK001 - Birthday Party</option>
                    <option>BK002 - Corporate Meeting</option>
                    <option>BK003 - Anniversary Celebration</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Category</label>
                  <select className="w-full mt-1 p-2 border border-border rounded-md">
                    <option>Select category...</option>
                    <option>Equipment</option>
                    <option>Facilities</option>
                    <option>Service</option>
                    <option>Catering</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Complaint Title</label>
                <Input placeholder="Brief description of the issue..." className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  placeholder="Please provide detailed information about the issue..."
                  rows={4}
                  className="mt-1"
                />
              </div>
              <div className="flex gap-2">
                <Button>Submit Complaint</Button>
                <Button variant="outline">Save Draft</Button>
              </div>
            </CardContent>
          </Card>

          {/* Complaints List */}
          <div className="space-y-4">
            {customerComplaints.map((complaint) => {
              const StatusIcon = getStatusIcon(complaint.status)
              return (
                <Card key={complaint.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <StatusIcon className="h-5 w-5 text-muted-foreground" />
                          <h3 className="text-lg font-semibold text-foreground">{complaint.title}</h3>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <span>#{complaint.id}</span>
                          <span>•</span>
                          <span>{complaint.event}</span>
                          <span>•</span>
                          <span>{complaint.venue}</span>
                          <span>•</span>
                          <span>Submitted {complaint.submittedDate}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getPriorityColor(complaint.priority)}>{complaint.priority}</Badge>
                        <Badge className={getStatusColor(complaint.status)}>{complaint.status}</Badge>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-muted-foreground leading-relaxed">{complaint.description}</p>
                    </div>

                    {complaint.response && (
                      <div className="mb-4 p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-sm font-medium text-foreground">Response from {complaint.venue}:</div>
                          <div className="text-xs text-muted-foreground">{complaint.responseDate}</div>
                        </div>
                        <p className="text-sm text-muted-foreground">{complaint.response}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{complaint.category}</Badge>
                        <span className="text-sm text-muted-foreground">Booking: {complaint.booking}</span>
                      </div>
                      <div className="flex gap-2">
                        {complaint.status !== "resolved" && (
                          <Button variant="outline" size="sm">
                            <Edit className="mr-2 h-4 w-4" />
                            Update
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="open" className="space-y-6">
          <div className="space-y-4">
            {customerComplaints
              .filter((complaint) => complaint.status === "open")
              .map((complaint) => {
                const StatusIcon = getStatusIcon(complaint.status)
                return (
                  <Card key={complaint.id} className="border-red-200">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <StatusIcon className="h-5 w-5 text-red-600" />
                            <h3 className="text-lg font-semibold text-foreground">{complaint.title}</h3>
                          </div>
                          <div className="text-sm text-muted-foreground mb-3">
                            {complaint.event} • {complaint.venue} • {complaint.submittedDate}
                          </div>
                        </div>
                        <Badge className="bg-red-100 text-red-800">awaiting response</Badge>
                      </div>

                      <p className="text-muted-foreground mb-4">{complaint.description}</p>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <div className="text-sm text-yellow-800">
                          Your complaint has been submitted and is awaiting a response from the venue. You will be
                          notified once they respond.
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
          </div>
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-6">
          <div className="space-y-4">
            {customerComplaints
              .filter((complaint) => complaint.status === "in-progress")
              .map((complaint) => {
                const StatusIcon = getStatusIcon(complaint.status)
                return (
                  <Card key={complaint.id} className="border-yellow-200">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <StatusIcon className="h-5 w-5 text-yellow-600" />
                            <h3 className="text-lg font-semibold text-foreground">{complaint.title}</h3>
                          </div>
                          <div className="text-sm text-muted-foreground mb-3">
                            {complaint.event} • {complaint.venue} • {complaint.submittedDate}
                          </div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">in progress</Badge>
                      </div>

                      <p className="text-muted-foreground mb-4">{complaint.description}</p>

                      {complaint.response && (
                        <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <div className="text-sm font-medium text-yellow-800 mb-1">
                            Response from {complaint.venue}:
                          </div>
                          <p className="text-sm text-yellow-700">{complaint.response}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
          </div>
        </TabsContent>

        <TabsContent value="resolved" className="space-y-6">
          <div className="space-y-4">
            {customerComplaints
              .filter((complaint) => complaint.status === "resolved")
              .map((complaint) => {
                const StatusIcon = getStatusIcon(complaint.status)
                return (
                  <Card key={complaint.id} className="border-green-200">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <StatusIcon className="h-5 w-5 text-green-600" />
                            <h3 className="text-lg font-semibold text-foreground">{complaint.title}</h3>
                          </div>
                          <div className="text-sm text-muted-foreground mb-3">
                            {complaint.event} • {complaint.venue} • {complaint.submittedDate}
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">resolved</Badge>
                      </div>

                      <p className="text-muted-foreground mb-4">{complaint.description}</p>

                      {complaint.response && (
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="text-sm font-medium text-green-800 mb-1">
                            Resolution from {complaint.venue}:
                          </div>
                          <p className="text-sm text-green-700">{complaint.response}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
