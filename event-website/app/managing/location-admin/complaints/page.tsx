"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, MessageSquare, Clock, CheckCircle, AlertCircle, Eye, MessageCircleReply } from "lucide-react"
import Navbar from "@/components/navbar"

export default function MyComplaintsPage() {
  const complaints = [
    {
      id: "C001",
      title: "Audio equipment malfunction during event",
      customer: "John Smith",
      booking: "BK001",
      event: "Tech Conference 2024",
      date: "2024-03-15",
      submittedDate: "2024-03-16",
      status: "open",
      priority: "high",
      category: "Equipment",
      description:
        "The main microphone system failed during the keynote presentation, causing significant disruption to the event.",
      response: null,
    },
    {
      id: "C002",
      title: "Parking availability issues",
      customer: "Sarah Johnson",
      booking: "BK002",
      event: "Business Summit",
      date: "2024-03-20",
      submittedDate: "2024-03-21",
      status: "in-progress",
      priority: "medium",
      category: "Facilities",
      description: "Insufficient parking spaces were available for attendees, causing delays and frustration.",
      response: "We are reviewing our parking allocation process and will implement improvements for future events.",
    },
    {
      id: "C003",
      title: "Catering service delay",
      customer: "Mike & Lisa",
      booking: "BK003",
      event: "Wedding Reception",
      date: "2024-02-14",
      submittedDate: "2024-02-15",
      status: "resolved",
      priority: "medium",
      category: "Catering",
      description: "Food service was delayed by 45 minutes, affecting the wedding schedule.",
      response: "We have addressed this issue with our catering partner and provided a partial refund as compensation.",
    },
    {
      id: "C004",
      title: "Temperature control problems",
      customer: "ABC Corp",
      booking: "BK004",
      event: "Corporate Training",
      date: "2024-04-02",
      submittedDate: "2024-04-03",
      status: "open",
      priority: "low",
      category: "Facilities",
      description: "The meeting room was too warm throughout the day, making attendees uncomfortable.",
      response: null,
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
    <div>
        <Navbar/>
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                <h1 className="text-3xl font-bold text-foreground">Complaint Management</h1>
                <p className="text-muted-foreground mt-1">Handle customer complaints and feedback for your venue</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Complaints</CardTitle>
                    <MessageSquare className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">23</div>
                    <p className="text-xs text-muted-foreground">
                    <span className="text-red-600">+2</span> from last month
                    </p>
                </CardContent>
                </Card>

                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Open Complaints</CardTitle>
                    <AlertCircle className="h-4 w-4 text-red-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">8</div>
                    <p className="text-xs text-muted-foreground">
                    <span className="text-red-600">Requires attention</span>
                    </p>
                </CardContent>
                </Card>

                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
                    <Clock className="h-4 w-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">5</div>
                    <p className="text-xs text-muted-foreground">
                    <span className="text-yellow-600">Being addressed</span>
                    </p>
                </CardContent>
                </Card>

                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Resolved</CardTitle>
                    <CheckCircle className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">10</div>
                    <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">This month</span>
                    </p>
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

                {/* Complaints List */}
                <div className="space-y-4">
                    {complaints.map((complaint) => {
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
                                <span>{complaint.customer}</span>
                                <span>•</span>
                                <span>{complaint.event}</span>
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
                            <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                                <div className="text-sm font-medium text-foreground mb-1">Your Response:</div>
                                <p className="text-sm text-muted-foreground">{complaint.response}</p>
                            </div>
                            )}

                            <div className="flex items-center justify-between pt-4 border-t border-border">
                            <div className="flex items-center gap-2">
                                <Badge variant="outline">{complaint.category}</Badge>
                                <span className="text-sm text-muted-foreground">Booking: {complaint.booking}</span>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm">
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                                </Button>
                                {complaint.status !== "resolved" && (
                                <Button size="sm">
                                    <MessageCircleReply className="mr-2 h-4 w-4" />
                                    Respond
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
                    {complaints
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
                                    {complaint.customer} • {complaint.event} • {complaint.submittedDate}
                                </div>
                                </div>
                                <Badge className={getPriorityColor(complaint.priority)}>{complaint.priority}</Badge>
                            </div>

                            <p className="text-muted-foreground mb-4">{complaint.description}</p>

                            <div className="space-y-3">
                                <Textarea placeholder="Write your response..." rows={3} />
                                <div className="flex gap-2">
                                <Button>Send Response</Button>
                                <Button variant="outline">Mark In Progress</Button>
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
                    {complaints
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
                                    {complaint.customer} • {complaint.event} • {complaint.submittedDate}
                                </div>
                                </div>
                                <Badge className="bg-yellow-100 text-yellow-800">in-progress</Badge>
                            </div>

                            <p className="text-muted-foreground mb-4">{complaint.description}</p>

                            {complaint.response && (
                                <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                                <div className="text-sm font-medium text-foreground mb-1">Your Response:</div>
                                <p className="text-sm text-muted-foreground">{complaint.response}</p>
                                </div>
                            )}

                            <div className="flex gap-2">
                                <Button>Mark as Resolved</Button>
                                <Button variant="outline">Add Update</Button>
                            </div>
                            </CardContent>
                        </Card>
                        )
                    })}
                </div>
                </TabsContent>

                <TabsContent value="resolved" className="space-y-6">
                <div className="space-y-4">
                    {complaints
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
                                    {complaint.customer} • {complaint.event} • {complaint.submittedDate}
                                </div>
                                </div>
                                <Badge className="bg-green-100 text-green-800">resolved</Badge>
                            </div>

                            <p className="text-muted-foreground mb-4">{complaint.description}</p>

                            {complaint.response && (
                                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                                <div className="text-sm font-medium text-green-800 mb-1">Resolution:</div>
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
    </div>
  )
}