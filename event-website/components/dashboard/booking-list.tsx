"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { RootState } from "@/store"
import axios from "axios"
import { toast } from "sonner"
import { Filter, MoreHorizontal, Search } from "lucide-react"
import { AddBookingForm } from "./add-booking-form"
import { ViewBookingDialog } from "./view-booking-profile"
import { EditBookingDialog } from "./edit-booking-dialog"
import { RequestManagementDialog } from "./request-managment-dialog"
import { ContactCustomerDialog } from "./contact-customer-dialog"

interface Booking {
    id: number
    created_at: Date
    attendances:number
    payment_status: string
    payment_method: string
    status: string
    notes: string[]
    users: Customer,
    venues: Location
}

interface Customer {
    id: number
    full_name: string
    email: string
}

interface Location {
  id: number
  name: string
  capacity: number
}

export function BookingsList() {
  // Use State Vars
  const [searchQuery, setSearchQuery] = useState("")
  const [bookings, setBookings] = useState<Booking[]>([])
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

  // Dialog states
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [isViewBookingOpen, setIsViewBookingOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isReqDialogOpen, setIsReqDialogOpen] = useState(false)
  const [isContactCustomerDialogOpen, setIsContactCustomerDialogOpen] = useState(false)

  // Searched Bookings
  const filteredBookings = Array.isArray(bookings) ? bookings.filter(
    (booking) =>
      booking.users.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.venues.name.toLowerCase().includes(searchQuery.toLowerCase())
  ) : []
  

  // Get All The Bookings
  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/v1/bookings`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
        const bookingsArray: Booking[] = Object.values(response.data)
        setBookings(bookingsArray)
    } catch (error) {
      toast.error("Failed To Fetch Bookings")
      console.error("Error fetching Bookings:", error)
    }
  }

  // Remove A Booking
  const removeBooking = async (id: number) => {
    try {
      const toastId = toast.loading("Deleting Booking ...")

      await axios.delete(`${apiUrl}/api/v1/bookings/${id}`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
        toast.success("Booking deleted successfully!", { id: toastId })
        fetchBookings()
    } catch (error) {
      toast.error("Failed to delete booking")
      console.error("Error deleting booking:", error)
    }
  }

  // Handle dialog actions
  const handleBookingReq = (booking: any) => {
    setSelectedBooking(booking)
    setIsReqDialogOpen(true)
  }

  const handleContactCustomer = (booking: any) => {
    setSelectedBooking(booking)
    setIsContactCustomerDialogOpen(true)
  }

  const handleEditBooking = (booking: any) => {
    setSelectedBooking(booking)
    setIsEditDialogOpen(true)
  }

  const handleViewBooking = (booking: any) => {
    setSelectedBooking(booking)
    setIsViewBookingOpen(true)
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  return (
    <div>
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 w-full max-w-sm">
              <div className="relative w-full">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search bookings..."
                  className="w-full pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <AddBookingForm onBookingAdded={fetchBookings} />
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>id</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Payment Status</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.length > 0 ? (
                  filteredBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <span className="font-medium">{booking.id}</span>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(booking.created_at).toISOString().split('T')[0]}</TableCell>
                      <TableCell>{booking.users.full_name}</TableCell>
                      <TableCell>{booking.venues.name}</TableCell>
                      <TableCell>
                        <Badge
                          variant={booking.payment_status === "paid" ? "outline" : "secondary"}
                          className={
                            booking.payment_status === "paid"
                              ? "bg-green-50 text-green-700 hover:bg-green-50 hover:text-green-700"
                              : ""
                          }
                        >
                          {booking.payment_status === "paid" ? "Paid" : "Pending"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleViewBooking(booking)}>View Booking</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditBooking(booking)}>Edit details</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleBookingReq(booking)}>
                              Manage Request
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleContactCustomer(booking)}>
                              Contact Customer
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onClick={() => removeBooking(booking.id)}>
                              Remove Booking
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No booking found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {selectedBooking && (
        <>
          <ViewBookingDialog
            isOpen={isViewBookingOpen}
            onClose={() => setIsViewBookingOpen(false)}
            booking={selectedBooking}
          />

          <EditBookingDialog
            isOpen={isEditDialogOpen}
            onClose={() => setIsEditDialogOpen(false)}
            booking={selectedBooking}
            onBookingUpdated={fetchBookings}
          />

          <RequestManagementDialog
            isOpen={isReqDialogOpen}
            onClose={() => setIsReqDialogOpen(false)}
            booking={selectedBooking}
            onRequestUpdated={fetchBookings}
          />

          <ContactCustomerDialog
            isOpen={isContactCustomerDialogOpen}
            onClose={() => setIsContactCustomerDialogOpen(false)}
            booking={selectedBooking}
          />
        </>
      )}
    </div>
  )
}