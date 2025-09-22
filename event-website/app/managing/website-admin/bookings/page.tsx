"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  Filter,
  Calendar,
  MapPin,
  Users,
  DollarSign,
  MoreHorizontal,
  Eye,
  Edit,
  XCircle,
  CheckCircle,
  AlertTriangle,
  Download,
  Plus,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useState } from "react"

interface Booking {
    id: number
    created_at: Date
    attendances:number
    payment_status: string
    payment_method: string
    type: string
    status: string
    notes: string[]
    users: Customer
    venues: any
}

interface Customer {
    id: number
    full_name: string
    email: string
}

export default function WebsiteAdminBookingsPage() {
  const [editingBooking, setEditingBooking] = useState<any>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  // const [allBookings, setAllBookings] = useState<Booking[]>([])
  const allBookings = [
    {
      id: "BK001",
      eventName: "Corporate Annual Meeting",
      customerName: "John Smith",
      customerEmail: "john@company.com",
      venue: "Grand Convention Center",
      venueAdmin: "Sarah Johnson",
      date: "2024-03-25",
      time: "09:00 - 17:00",
      attendees: 150,
      amount: "$5,500",
      commission: "$550",
      status: "confirmed",
      paymentStatus: "paid",
      type: "upcoming",
      bookingDate: "2024-02-15",
      specialRequests: "AV equipment, catering for 150",
    },
    {
      id: "BK002",
      eventName: "Wedding Reception",
      customerName: "Emily Davis",
      customerEmail: "emily@email.com",
      venue: "Garden Venue",
      venueAdmin: "Mike Wilson",
      date: "2024-04-10",
      time: "18:00 - 23:00",
      attendees: 80,
      amount: "$3,200",
      commission: "$320",
      status: "confirmed",
      paymentStatus: "paid",
      type: "upcoming",
      bookingDate: "2024-01-20",
      specialRequests: "Floral arrangements, dance floor",
    },
    {
      id: "BK003",
      eventName: "Birthday Party",
      customerName: "Robert Brown",
      customerEmail: "robert@email.com",
      venue: "Historic Ballroom",
      venueAdmin: "Lisa Chen",
      date: "2024-02-14",
      time: "19:00 - 23:00",
      attendees: 50,
      amount: "$2,500",
      commission: "$250",
      status: "completed",
      paymentStatus: "paid",
      type: "past",
      bookingDate: "2024-01-10",
      specialRequests: "Birthday decorations, cake table",
    },
    {
      id: "BK004",
      eventName: "Product Launch",
      customerName: "Tech Startup Inc",
      customerEmail: "events@techstartup.com",
      venue: "Modern Conference Hall",
      venueAdmin: "David Kim",
      date: "2024-03-30",
      time: "14:00 - 18:00",
      attendees: 200,
      amount: "$4,800",
      commission: "$480",
      status: "pending",
      paymentStatus: "pending",
      type: "upcoming",
      bookingDate: "2024-03-01",
      specialRequests: "Tech setup, live streaming equipment",
    },
    {
      id: "BK005",
      eventName: "Charity Gala",
      customerName: "Hope Foundation",
      customerEmail: "contact@hopefoundation.org",
      venue: "Luxury Hotel Ballroom",
      venueAdmin: "Anna Martinez",
      date: "2024-05-15",
      time: "19:00 - 24:00",
      attendees: 300,
      amount: "$8,500",
      commission: "$850",
      status: "cancelled",
      paymentStatus: "refunded",
      type: "cancelled",
      bookingDate: "2024-02-01",
      specialRequests: "Auction setup, VIP area",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "refunded":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleEditBooking = (booking: any) => {
    setEditingBooking(booking)
    setIsEditDialogOpen(true)
  }

  const handleSaveBooking = () => {
    // Here you would typically save to your backend
    setIsEditDialogOpen(false)
    setEditingBooking(null)
  }

  const handleStatusChange = (bookingId: string, newStatus: string) => {
    // Update booking status logic here
  }

  const handleCancelBooking = (bookingId: string) => {
    // Cancel booking logic here
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">All Bookings Management</h1>
          <p className="text-muted-foreground mt-1">Manage all venue bookings across the platform</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Booking
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">1,247</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Approval</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">23</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-yellow-600">+5</span> new requests
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$234,500</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+18%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Commission Earned</CardTitle>
            <DollarSign className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$23,450</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+18%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Venues</CardTitle>
            <MapPin className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">45</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+3</span> new venues
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Bookings</TabsTrigger>
          <TabsTrigger value="pending">Pending Approval</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {/* Filters and Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search bookings, customers, venues..." className="pl-10" />
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by venue" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Venues</SelectItem>
                    <SelectItem value="grand-convention">Grand Convention Center</SelectItem>
                    <SelectItem value="garden-venue">Garden Venue</SelectItem>
                    <SelectItem value="historic-ballroom">Historic Ballroom</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  More Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bookings List */}
          <div className="space-y-4">
            {allBookings.map((booking) => (
              <Card key={booking.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{booking.eventName}</h3>
                        <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                        <Badge className={getPaymentStatusColor(booking.paymentStatus)}>{booking.paymentStatus}</Badge>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground mb-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>Customer: {booking.customerName}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>Venue: {booking.venue}</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>
                              {booking.date} • {booking.time}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            <span>
                              Revenue: {booking.amount} • Commission: {booking.commission}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Attendees: {booking.attendees} • Venue Admin: {booking.venueAdmin} • Booked:{" "}
                        {booking.bookingDate}
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEditBooking(booking)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Booking
                        </DropdownMenuItem>
                        {booking.status === "pending" && (
                          <>
                            <DropdownMenuItem onClick={() => handleStatusChange(booking.id, "confirmed")}>
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Approve Booking
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => handleStatusChange(booking.id, "cancelled")}
                            >
                              <XCircle className="mr-2 h-4 w-4" />
                              Reject Booking
                            </DropdownMenuItem>
                          </>
                        )}
                        {booking.status === "confirmed" && (
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleCancelBooking(booking.id)}
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Cancel Booking
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {booking.specialRequests && (
                    <div className="pt-3 border-t border-border">
                      <div className="text-sm">
                        <span className="font-medium text-muted-foreground">Special Requests:</span>
                        <span className="ml-2 text-foreground">{booking.specialRequests}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Pending Tab */}
        <TabsContent value="pending" className="space-y-6">
          <div className="space-y-4">
            {allBookings
              .filter((booking) => booking.status === "pending")
              .map((booking) => (
                <Card key={booking.id} className="border-yellow-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{booking.eventName}</h3>
                          <Badge className="bg-yellow-100 text-yellow-800">pending approval</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">
                          {booking.customerName} • {booking.venue} • {booking.date}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {booking.attendees} attendees • {booking.amount}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleStatusChange(booking.id, "confirmed")}>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Approve
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEditBooking(booking)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleStatusChange(booking.id, "cancelled")}
                        >
                          <XCircle className="mr-2 h-4 w-4" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        {/* Upcoming Tab */}
        <TabsContent value="upcoming" className="space-y-6">
          <div className="space-y-4">
            {allBookings
              .filter((booking) => booking.type === "upcoming")
              .map((booking) => (
                <Card key={booking.id} className="border-blue-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{booking.eventName}</h3>
                          <Badge className="bg-blue-100 text-blue-800">upcoming</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">
                          {booking.customerName} • {booking.venue} • {booking.date}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {booking.attendees} attendees • {booking.amount}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleStatusChange(booking.id, "completed")}>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Complete
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEditBooking(booking)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        {/* Completed Tab */}
        <TabsContent value="completed" className="space-y-6">
          <div className="space-y-4">
            {allBookings
              .filter((booking) => booking.status === "completed")
              .map((booking) => (
                <Card key={booking.id} className="border-gray-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{booking.eventName}</h3>
                          <Badge className="bg-gray-100 text-gray-800">completed</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">
                          {booking.customerName} • {booking.venue} • {booking.date}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {booking.attendees} attendees • {booking.amount}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleStatusChange(booking.id, "cancelled")}>
                          <XCircle className="mr-2 h-4 w-4" />
                          Cancel
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEditBooking(booking)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        {/* Cancelled Tab */}
        <TabsContent value="cancelled" className="space-y-6">
          <div className="space-y-4">
            {allBookings
              .filter((booking) => booking.status === "cancelled")
              .map((booking) => (
                <Card key={booking.id} className="border-red-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{booking.eventName}</h3>
                          <Badge className="bg-red-100 text-red-800">cancelled</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">
                          {booking.customerName} • {booking.venue} • {booking.date}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {booking.attendees} attendees • {booking.amount}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleEditBooking(booking)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Booking - {editingBooking?.id}</DialogTitle>
            <DialogDescription>
              Make changes to this booking. As a website admin, you have full editing privileges.
            </DialogDescription>
          </DialogHeader>

          {editingBooking && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventName">Event Name</Label>
                  <Input
                    id="eventName"
                    value={editingBooking.eventName}
                    onChange={(e) => setEditingBooking({ ...editingBooking, eventName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerName">Customer Name</Label>
                  <Input
                    id="customerName"
                    value={editingBooking.customerName}
                    onChange={(e) => setEditingBooking({ ...editingBooking, customerName: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="venue">Venue</Label>
                  <Select
                    value={editingBooking.venue}
                    onValueChange={(value) => setEditingBooking({ ...editingBooking, venue: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Grand Convention Center">Grand Convention Center</SelectItem>
                      <SelectItem value="Garden Venue">Garden Venue</SelectItem>
                      <SelectItem value="Historic Ballroom">Historic Ballroom</SelectItem>
                      <SelectItem value="Modern Conference Hall">Modern Conference Hall</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="attendees">Attendees</Label>
                  <Input
                    id="attendees"
                    type="number"
                    value={editingBooking.attendees}
                    onChange={(e) =>
                      setEditingBooking({ ...editingBooking, attendees: Number.parseInt(e.target.value) })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={editingBooking.date}
                    onChange={(e) => setEditingBooking({ ...editingBooking, date: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    value={editingBooking.time}
                    onChange={(e) => setEditingBooking({ ...editingBooking, time: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    value={editingBooking.amount}
                    onChange={(e) => setEditingBooking({ ...editingBooking, amount: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="commission">Commission</Label>
                  <Input
                    id="commission"
                    value={editingBooking.commission}
                    onChange={(e) => setEditingBooking({ ...editingBooking, commission: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={editingBooking.status}
                    onValueChange={(value) => setEditingBooking({ ...editingBooking, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentStatus">Payment Status</Label>
                  <Select
                    value={editingBooking.paymentStatus}
                    onValueChange={(value) => setEditingBooking({ ...editingBooking, paymentStatus: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="refunded">Refunded</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialRequests">Special Requests</Label>
                <Textarea
                  id="specialRequests"
                  value={editingBooking.specialRequests}
                  onChange={(e) => setEditingBooking({ ...editingBooking, specialRequests: e.target.value })}
                  rows={3}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveBooking}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
