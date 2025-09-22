"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Filter,
  Calendar,
  Users,
  DollarSign,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Navbar from "@/components/navbar"
import { useEffect, useState } from "react"
import axios from "axios"
import { useSelector } from "react-redux"
import { RootState } from "@/store"
import { toast } from "sonner"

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

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [bookingRequests, setBookingRequests] = useState<Booking[]>([])
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/v1/bookings/venue/upcoming-bookings`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
        const bookingsWithDates = response.data.map((booking: Booking) => ({
            ...booking,
            created_at: new Date(booking.created_at)
        }))
        setBookings(bookingsWithDates)
        const pendingRequests = bookingsWithDates.filter((booking: any) => booking.status === "pending")
        setBookingRequests(pendingRequests)
    } catch (error) {
      console.error("Error fetching Bookings:", error)
    }
  }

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

  const handleManageReq = (id: number, status: string) => {
      axios.patch(`${apiUrl}/api/v1/bookings/venue-res/${id}`, {
        status
      }, {
          headers: {
              Authorization: `Bearer ${accessToken}`
          }
      })
          .then((response) => {
              toast.success(`Booking Request ${status}`)
            fetchBookings()
          })
          .catch((err) => {
              toast.error(`Booking Is Not ${status}`)
          })
  }
  useEffect(() => {
    fetchBookings()
  }, [])
    
  return (
    <div>
        <Navbar/>
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                <h1 className="text-3xl font-bold text-foreground">My Venue Bookings</h1>
                <p className="text-muted-foreground mt-1">Manage bookings for your venue and handle booking requests</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Bookings</CardTitle>
                    <Calendar className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                          <div className="text-2xl font-bold text-foreground">{bookings.length}</div>
                    <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">+8</span> from last month
                    </p>
                </CardContent>
                </Card>

                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Upcoming Events</CardTitle>
                    <Users className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">12</div>
                    <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">+3</span> from last month
                    </p>
                </CardContent>
                </Card>

                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Pending Requests</CardTitle>
                    <Calendar className="h-4 w-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">5</div>
                    <p className="text-xs text-muted-foreground">
                    <span className="text-yellow-600">+2</span> new requests
                    </p>
                </CardContent>
                </Card>

                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-purple-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">$8,450</div>
                    <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">+12%</span> from last month
                    </p>
                </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="all" className="space-y-6">
                <TabsList>
                <TabsTrigger value="all">All Bookings</TabsTrigger>
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="past">Past Events</TabsTrigger>
                <TabsTrigger value="requests">Booking Requests</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-6">
                {/* Filters and Search */}
                <Card>
                    <CardContent className="pt-6">
                    <div className="flex gap-4">
                        <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search bookings..." className="pl-10" />
                        </div>
                        <Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" />
                        Filter
                        </Button>
                    </div>
                    </CardContent>
                </Card>

                {/* Bookings Table */}
                <Card>
                    <CardHeader>
                    <CardTitle>All Bookings</CardTitle>
                    <CardDescription>Complete overview of your venue bookings</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <div className="rounded-md border">
                        <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                            <tr className="border-b bg-muted/50">
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                                Booking ID
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Event</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Customer</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                                Date & Time
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                                Attendees
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Amount</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Payment</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {bookings.map((booking) => (
                                <tr key={booking.id} className="border-b">
                                <td className="h-12 px-4 align-middle">
                                    <span className="font-medium">{booking.id}</span>
                                </td>
                                <td className="h-12 px-4 align-middle">
                                    <div className="font-medium">{booking.venues.category}</div>
                                </td>
                                <td className="h-12 px-4 align-middle">
                                    <span>{booking.users.full_name}</span>
                                </td>
                                <td className="h-12 px-4 align-middle">
                                    <div>
                                    <div className="font-medium">{booking.created_at.getDate()}</div>
                                    <div className="text-sm text-muted-foreground">{booking.created_at.getTime()}</div>
                                    </div>
                                </td>
                                <td className="h-12 px-4 align-middle">
                                    <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4 text-muted-foreground" />
                                    <span>{booking.attendances}</span>
                                    </div>
                                </td>
                                <td className="h-12 px-4 align-middle">
                                    <span className="font-medium">{booking.venues.price}</span>
                                </td>
                                <td className="h-12 px-4 align-middle">
                                    <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                                </td>
                                <td className="h-12 px-4 align-middle">
                                    <Badge className={getPaymentStatusColor(booking.payment_status)}>
                                    {booking.payment_status}
                                    </Badge>
                                </td>
                                <td className="h-12 px-4 align-middle">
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
                                        <DropdownMenuItem>
                                        <Edit className="mr-2 h-4 w-4" />
                                        Modify Booking
                                        </DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete Booking
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                    </DropdownMenu>
                                </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        </div>
                    </div>
                    </CardContent>
                </Card>
                </TabsContent>

                <TabsContent value="upcoming" className="space-y-6">
                <Card>
                    <CardHeader>
                    <CardTitle>Upcoming Events</CardTitle>
                    <CardDescription>Events scheduled for the future</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <div className="space-y-4">
                        {bookings
                        .filter((booking) => booking.type === "upcoming")
                        .map((booking) => (
                            <div
                            key={booking.id}
                            className="flex items-center justify-between p-4 border border-border rounded-lg"
                            >
                            <div className="flex-1">
                                <div className="font-medium">{booking.id}</div>
                                <div className="text-sm text-muted-foreground">
                                {booking.users.full_name} • {booking.created_at.getDate()} • {booking.attendances} attendees
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                <div className="font-medium">{booking.venues.price}</div>
                                <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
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
                                    <DropdownMenuItem>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Modify Booking
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                            </div>
                        ))}
                    </div>
                    </CardContent>
                </Card>
                </TabsContent>

                <TabsContent value="past" className="space-y-6">
                <Card>
                    <CardHeader>
                    <CardTitle>Past Events</CardTitle>
                    <CardDescription>Completed events and booking history</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <div className="space-y-4">
                        {bookings
                        .filter((booking) => booking.type === "past")
                        .map((booking) => (
                            <div
                            key={booking.id}
                            className="flex items-center justify-between p-4 border border-border rounded-lg"
                            >
                            <div className="flex-1">
                                <div className="font-medium">{booking.id}</div>
                                <div className="text-sm text-muted-foreground">
                                {booking.users.full_name} • {booking.created_at.getDate()} • {booking.attendances} attendees
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                <div className="font-medium">{booking.venues.price}</div>
                                <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                                </div>
                                <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                                </Button>
                            </div>
                            </div>
                        ))}
                    </div>
                    </CardContent>
                </Card>
                </TabsContent>

                <TabsContent value="requests" className="space-y-6">
                <Card>
                    <CardHeader>
                    <CardTitle>Booking Requests</CardTitle>
                    <CardDescription>New booking requests awaiting your approval</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <div className="space-y-4">
                        {bookingRequests.map((request) => (
                        <div key={request.id} className="p-4 border border-border rounded-lg">
                            <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                                <div className="font-medium text-lg">{request.venues.category}</div>
                                <div className="text-muted-foreground">
                                Requested by {request.users.full_name} • Submitted 
                                    {
                                        ` ${request.created_at.getFullYear()}/${request.created_at.getMonth()}/${request.created_at.getDay()}`
                                    }
                                </div>
                            </div>
                            <Badge className="bg-yellow-100 text-yellow-800">{request.status}</Badge>
                            </div>

                            <div className="grid md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <div className="text-sm text-muted-foreground">Requested Date</div>
                                <div className="font-medium">
                                    {request.created_at.getFullYear()}/
                                    {request.created_at.getMonth()}/
                                    {request.created_at.getDay()}
                                    </div>
                            </div>
                            <div>
                                <div className="text-sm text-muted-foreground">Attendees</div>
                                <div className="font-medium">{request.attendances}</div>
                            </div>
                            <div>
                                <div className="text-sm text-muted-foreground">Estimated Amount</div>
                                <div className="font-medium">{request.venues.price}</div>
                            </div>
                            </div>

                            <div className="flex gap-2">
                            <Button size="sm" 
                                onClick={() => handleManageReq(request.id, "confirmed")}>
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Approve
                            </Button>
                            <Button variant="destructive" size="sm"
                                onClick={() => handleManageReq(request.id, "cancelled")}>
                                <XCircle className="mr-2 h-4 w-4" />
                                Decline
                            </Button>
                            </div>
                        </div>
                        ))}
                    </div>
                    </CardContent>
                </Card>
                </TabsContent>
            </Tabs>
        </div>
    </div>
  )
}
