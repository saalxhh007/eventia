"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users, DollarSign } from "lucide-react"
import BookingForm from "@/components/booking-form"
import { useSelector } from "react-redux"
import { RootState } from "@/store"
import Navbar from "@/components/navbar"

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
}

export default function BookingPage() {
  const [location, setLocation] = useState<Location | null>(null)
  const stateLocation = useSelector((state: RootState) => state.location)

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API

  useEffect(() => {
      try {
        setLocation(stateLocation)
      } catch (error) {
        console.error("Error parsing location data:", error)
      }
  }, [])

  if (!location) {
    return (
      <div className="min-h-screen bg-[#F6F4EF] flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-2">No Location Selected</h2>
            <p className="text-gray-600">Please select a venue first to proceed with booking.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const coverImage =
    location.images?.find((img: any) => img.is_cover) || location.images?.[0]

  return (
    <div>
        <Navbar/>
      <div className="min-h-screen container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-[#2C3E50] mb-2">Book Your Event Venue</h1>
          <p className="text-gray-600">Complete your reservation details below</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Location Info */}
          <div className="space-y-6">
            <Card className="overflow-hidden">
              <div className="relative h-64">
                <img
                  src={`${apiUrl}${coverImage?.image_url}` || "/placeholder.svg"}
                  alt={coverImage?.title || location.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 text-[#2C3E50]">
                    {location.category}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-2xl text-[#2C3E50]">{location.name}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">{location.description}</p>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-[#A6C5E5]" />
                    <span className="text-gray-700">
                      {location.address}, {location.municipality}, {location.district}, {location.state}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-[#A6C5E5]" />
                    <span className="text-gray-700">Capacity: {location.capacity} guests</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="w-4 h-4 text-[#A6C5E5]" />
                    <span className="text-gray-700">Price: ${location.price} per event</span>
                  </div>
                </div>

                {location.amenities && location.amenities.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-[#2C3E50] mb-2">Amenities</h4>
                    <div className="flex flex-wrap gap-2">
                      {location.amenities.slice(0, 6).map((amenity, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                      {location.amenities.length > 6 && (
                        <Badge variant="outline" className="text-xs">
                          +{location.amenities.length - 6} more
                        </Badge>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Booking Form */}
          <div>
            <BookingForm location={location} />
          </div>
        </div>
      </div>
    </div>
  )
}
