import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Users, DollarSign, Calendar } from "lucide-react"
import { Button } from "./ui/button"
import { useRouter } from "next/navigation"
import { useDispatch } from "react-redux"
import { setLocation } from "@/store/slices/location.slice"

interface Images {
  id: number
  image_url: string
  title: string
  is_cover: boolean
  created_at: string
  venue_id: number
}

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
  amenities: string[]
  is_active: boolean
  is_available: boolean
  created_at: string
  updated_at: string
  images: any
}

interface LocationDetailsProps {
  location: Location
}

export default function LocationDetails({ location }: LocationDetailsProps) {
  const coverImage =
    location.images?.find((img: any) => img.is_cover) || location.images?.[0]
  const otherImages = location.images?.filter((img: any) => !img.is_cover) || []
  const router = useRouter()
  const dispatch = useDispatch()

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API

  const placeReservation = () => {
    router.push("/booking")
    dispatch(setLocation(location))
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Images */}
        <div className="space-y-4">
          {/* Main Cover Image */}
          <div className="relative h-80 lg:h-96 rounded-lg overflow-hidden bg-muted">
            {coverImage ? (
              <img
                src={`${apiUrl}${coverImage.image_url}` || "/placeholder.svg?height=400&width=600&query=venue"}
                alt={coverImage.title || location.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted">
                <img
                  src="/elegant-wedding-venue.png"
                  alt={`${location.name} placeholder`}
                  className="w-full h-full object-cover opacity-50"
                />
              </div>
            )}
          </div>

          {/* Additional Images Grid */}
          {otherImages.length > 0 && (
            <div className="grid grid-cols-2 gap-4">
              {otherImages.slice(0, 2).map((image: any) => (
                <div key={image.id} className="relative h-32 rounded-lg overflow-hidden">
                  <img
                    src={image.image_url || "/placeholder.svg?height=150&width=200&query=venue"}
                    alt={image.title || `${location.name} image`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Rest of images in a row */}
          {otherImages.length > 2 && (
            <div className="grid grid-cols-2 gap-4">
              {otherImages.slice(2, 4).map((image: any) => (
                <div key={image.id} className="relative h-32 rounded-lg overflow-hidden">
                  <img
                    src={image.image_url || "/placeholder.svg?height=150&width=200&query=venue"}
                    alt={image.title || `${location.name} image`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column - Details */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant={location.is_available ? "default" : "secondary"}>
                  {location.is_available ? "Available" : "Unavailable"}
                </Badge>
                <Badge variant="outline">{location.category}</Badge>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-4">{location.name}</h1>
              <p className="text-muted-foreground text-lg leading-relaxed">{location.description}</p>
            </div>
            <Button
              onClick={placeReservation}
              className="w-2/4 bg-[#A6C5E5] hover:bg-[#0d5298] hover:text-[#F6F4EF] transition-all duration-300 ease-in-out">
              Locate Your Event Venue
            </Button>
          </div>

          {/* Location Info */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-muted-foreground">{location.address}</p>
                  <p className="text-sm text-muted-foreground">
                    {location.municipality}, {location.district}, {location.state}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Capacity</p>
                  <p className="text-muted-foreground">{location.capacity} people</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Price</p>
                  <p className="text-muted-foreground">{location.price} DA</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Listed</p>
                  <p className="text-muted-foreground">{new Date(location.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
