"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Filter, MapPin, Users, Star, MoreHorizontal, Eye, Edit, Trash2, Plus, ShieldCheck } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useEffect, useState } from "react"
import axios from "axios"
import { toast } from "sonner"
import { useSelector } from "react-redux"
import { RootState } from "@/store"

interface Location {
  id: number
  name: string
  description: string
  category: string
  address: string
  state: string
  district: string
  municipality: string
  capacity: number
  price: number
  is_active: boolean
  is_available: boolean
  images?: Array<{
    image_url: string
    title: string
    is_cover: boolean
  }>
  amenities?: string[]
  reviews?: any[]
  bookings?: Booking[]
  average_rating?: number
}

interface Booking {
    id: number
    created_at: Date
    attendances:number
    payment_status: string
    payment_method: string
    type: string
    status: string
    notes: string[]
    venues: any
}

export default function VenuesPage() {
  const [venues, setVenues] = useState<Location[]>([])
  const [loading, setLoading] = useState(false)

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

  let ratings = 0;
  venues.forEach((venue) => {
    if (venue.reviews) {
      venue.reviews.forEach((review) => {
        ratings += review.rating
      })
      venue.average_rating = venue.reviews.length > 0 ? ratings / venue.reviews.length : 0
    } else {
      venue.average_rating = 0
    }
  })

  const getStatusColor = (status: boolean) => {
    switch (status) {
      case true:
        return "bg-green-100 text-green-800"
      case false:
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const fetchLocations = () => {
    setLoading(true)
    axios.get(`${apiUrl}/api/v1/venues`)
    .then((response) => {
      setVenues(response.data)
    })
    .catch((err) => {
        console.error(err)
    })
    .finally(() => {
        setLoading(false)
    })
  }

  const handleActivateVenue = (id: number, name: string) => {
    setLoading(true)
    axios.post(`${apiUrl}/api/v1/venues/activate/${id}`, {}, {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    })
    .then((response) => {
      toast.success(`Venue ${name} Has Been Added Successfully`)
    })
    .catch((err) => {
        console.error(err)
    })
    .finally(() => {
        setLoading(false)
    })
  }

  useEffect(() => {
    fetchLocations()
  }, [])

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Venue Management</h1>
          <p className="text-muted-foreground mt-1">Manage all venues, their admins, and track performance metrics</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Venue
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Venues</CardTitle>
            <MapPin className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{venues.length}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+3</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Venues</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">76</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">4.7</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+0.1</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Commission</CardTitle>
            <Star className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$12,350</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+15%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search venues..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Venues Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {venues.map((venue) => (
          <Card key={venue.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{venue.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1 mt-1">
                    <MapPin className="h-4 w-4" />
                    {venue.name}
                  </CardDescription>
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
                    <DropdownMenuItem
                      onClick={() => handleActivateVenue(venue.id, venue.name)}
                    >
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      {
                        loading ? `Activating Venue ...` : `Activate Venue`
                      }
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Venue
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete Venue
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge className={getStatusColor(venue.is_active)}>
                  {venue.is_active
                    ? `active`
                    : `inactive`
                }
                </Badge>
                <Badge variant="outline">{venue.category}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Capacity</span>
                  <div className="font-medium flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {venue.capacity}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Rating</span>
                  <div className="font-medium flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    {venue.average_rating}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Bookings</span>
                  <div className="font-medium">{venue.bookings?.length}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Revenue</span>
                  <div className="font-medium text-green-600">
                    {venue.bookings && venue.bookings.length
                      ? venue.price * venue.bookings.length
                      : 0
                    }
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      {/* <AvatarFallback className="text-xs">{venue.adminInitials}</AvatarFallback> */}
                    </Avatar>
                    <div>
                      {/* <div className="text-sm font-medium">{venue.admin}</div>
                      <div className="text-xs text-muted-foreground">Venue Admin</div> */}
                    </div>
                  </div>
                  <div className="text-right">
                    {/* <div className="text-sm font-medium text-accent">{venue.commission}</div> */}
                    <div className="text-xs text-muted-foreground">Commission</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
