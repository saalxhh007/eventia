"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Users, Star, Camera, Upload, Trash2, Edit, Save, Plus, Loader2 } from "lucide-react"
import Navbar from "@/components/navbar"
import { useEffect, useRef, useState } from "react"
import axios from "axios"
import { useSelector } from "react-redux"
import { RootState } from "@/store"
import { toast } from "sonner"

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
    id: number
    image_url: string
    title: string
    is_cover: boolean
  }>
  amenities?: string[]
  bookings?:  any[]
}

interface Review {
    id: number
    rating: number
    comment: string
    status: string
    image: string
    users: User
}

interface User {
    full_name: string
}

export default function MyVenuePage() {
  const [venueInfo, setVenueInfo] = useState<Location>()
  const [reviews, setReviews] = useState<Review[]>([])
  const [recentReviews, setRecentReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  
  const thisMonth = new Date().getMonth()
  const thisYear = new Date().getFullYear()
  let ratings = 0;
  reviews.forEach((review) => {
    ratings += review.rating;
  })  
  const average_rate = reviews.length > 0 ? ratings / reviews.length : 0
  
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

    const fetchVenueData = async () => {
    try {
        setLoading(true)
        const [venueRes, imagesRes] = await Promise.all([
        axios.get(`${apiUrl}/api/v1/venues/get/my-venue`, {
            headers: { Authorization: `Bearer ${accessToken}` },
        }),
        axios.get(`${apiUrl}/api/v1/venue-images`, {
            headers: { Authorization: `Bearer ${accessToken}` },
        }),
        ])

        const venue = venueRes.data[0]

        // ✅ Flatten images
        const images = imagesRes.data?.images || []

        setVenueInfo({
        ...venue,
        images,
        })
    } catch (err) {
        console.error(err)
    } finally {
        setLoading(false)
    }
    }

  const fetchReviews = () => {
    setLoading(true)
      axios.get(`${apiUrl}/api/v1/reviews/my/location`, {
          headers: {
            Authorization: `Bearer ${accessToken}`
        }
    })
    .then((response) => {
        setReviews(response.data)
        setRecentReviews(response.data.slice(-5))
    })
    .catch((err) => {
        console.error(err)
    })
    .finally(() => {
        setLoading(false)
    })
  }
  
  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return

    const files = Array.from(e.target.files)
    const formData = new FormData()

    files.forEach((file) => {
      formData.append("image", file)
    })

    try {
      setLoading(true)
      const response = await axios.post(
        `${apiUrl}/api/v1/venue-images/${venueInfo?.id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "multipart/form-data",
          },
        }
      )

        toast.success("Images uploaded successfully!")
        fetchVenueData()
    } catch (error: any) {
      toast.error(error?.response?.data?.error || "Failed to upload images")
      console.error("Upload error:", error)
    } finally {
      setLoading(false)
    }
  }
  
  const deleteImage = (id: number) => {
    setLoading(true)
        axios.delete(`${apiUrl}/api/v1/venue-images/${id}`, {
            headers: { Authorization: `Bearer ${accessToken}` },
        })
            .then((response) => {
                toast.success("image deleted successfully")
                fetchVenueData()
            })
            .catch((err) => {
                toast.error("Failed To Delete The Image")
            })
            .finally(() => {
                setLoading(false)
            })
  } 
  
  useEffect(() => {
    fetchVenueData()
    fetchReviews()
  }, [])
  
  return (
      <div>
        <Navbar/>
        {
            loading 
            ? (
                <div className="flex justify-center items-center min-h-[50vh]">
                    <Loader2 className="animate-spin h-8 w-8" />
                </div>
              )
            : (
                <div className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                        <h1 className="text-3xl font-bold text-foreground">My Venue</h1>
                        <p className="text-muted-foreground mt-1">Manage your venue information, images, and settings</p>
                        </div>
                        <div className="flex gap-2">
                        <Button variant="outline">
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Mode
                        </Button>
                        <Button>
                            <Save className="mr-2 h-4 w-4" />
                            Save Changes
                        </Button>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                            <div className="flex items-start justify-between">
                                <div>
                                <CardTitle className="text-2xl">{venueInfo?.name}</CardTitle>
                                <CardDescription className="flex items-center gap-2 mt-2">
                                    <MapPin className="h-4 w-4" />
                                    {`${venueInfo?.state} ${venueInfo?.district} ${venueInfo?.municipality}`}
                                </CardDescription>
                                </div>
                                <Badge className="bg-green-100 text-green-800">
                                    {venueInfo?.is_available ?
                                        `available`:
                                        `not available`
                                    }
                                    </Badge>
                            </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                            <div>
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                id="description"
                                value={venueInfo?.description}
                                rows={4}
                                className="mt-2"
                                placeholder="Describe your venue..."
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                <Label htmlFor="capacity">Capacity</Label>
                                <div className="flex items-center gap-2 mt-2">
                                    <Users className="h-4 w-4 text-muted-foreground" />
                                    <Input id="capacity" value={venueInfo?.capacity} type="number" />
                                </div>
                                </div>
                                <div>
                                <Label>Current Rating</Label>
                                <div className="flex items-center gap-2 mt-2">
                                    <Star className="h-4 w-4 text-yellow-500" />
                                    <span className="font-medium">{average_rate}</span>
                                    <span className="text-muted-foreground">{reviews.length} reviews</span>
                                </div>
                                </div>
                            </div>

                            <div>
                                <Label>Amenities</Label>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {
                                            venueInfo?.amenities && venueInfo.amenities.length > 0 ? (
                                                venueInfo.amenities.map((amenity, index) => (
                                                    <Badge key={index} variant="secondary" className="cursor-pointer">
                                                        {amenity}
                                                        <Trash2 className="ml-2 h-3 w-3" />
                                                    </Badge>
                                                ))
                                            ) : (
                                                <p>No amenities available</p>
                                            )
                                        }
                                        <Button variant="outline" size="sm">
                                            <Plus className="mr-2 h-3 w-3" />
                                            Add Amenity
                                        </Button>
                                    </div>
                            </div>
                            </CardContent>
                        </Card>
                        </div>

                        <div className="space-y-6">
                        <Card>
                            <CardHeader>
                            <CardTitle>Pricing</CardTitle>
                            <CardDescription>Set your venue pricing rates</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="hourly">Hourly Rate</Label>
                                <div className="flex items-center gap-2 mt-1">
                                <span className="text-muted-foreground">DA</span>
                                <Input id="hourly" value={(venueInfo?.price ?? 0)} type="number" />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="daily">Daily Rate</Label>
                                <div className="flex items-center gap-2 mt-1">
                                <span className="text-muted-foreground">DA</span>
                                <Input id="daily" value={venueInfo?.price} type="number" />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="weekend">Weekend Rate</Label>
                                <div className="flex items-center gap-2 mt-1">
                                <span className="text-muted-foreground">DA</span>
                                <Input id="weekend" value={((venueInfo?.price ?? 0) * 2)  } type="number" />
                                </div>
                            </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                            <CardTitle>Quick Stats</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Total Bookings</span>
                                <span className="font-medium">{venueInfo?.bookings?.length}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">This Month</span>
                                <span className="font-medium">
                                    {
                                        venueInfo?.bookings?.filter(booking => {
                                            const bookingDate = new Date(booking.event_date)
                                            return bookingDate.getMonth() === thisMonth && bookingDate.getFullYear() === thisYear
                                        }).length || 0
                                    }
                                </span>
                            </div>
                            </CardContent>
                        </Card>
                        </div>
                    </div>

                    <Tabs defaultValue="images" className="space-y-6">
                        <TabsList>
                        <TabsTrigger value="images">Images</TabsTrigger>
                        <TabsTrigger value="reviews">Reviews</TabsTrigger>
                        <TabsTrigger value="settings">Settings</TabsTrigger>
                        </TabsList>

                        <TabsContent value="images" className="space-y-6">
                        <Card>
                            <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Camera className="h-5 w-5" />
                                Venue Images
                            </CardTitle>
                            <CardDescription>Manage your venue photos to attract more customers</CardDescription>
                            </CardHeader>
                            <CardContent>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                                {venueInfo?.images?.map((image, index) => (
                                <div key={index} className="relative group">
                                    <img
                                    src={`${apiUrl}${image.image_url}` || "/placeholder.svg"}
                                    alt={image.title || `Venue image ${index + 1}`}
                                    className="w-full h-48 object-cover rounded-lg border border-border"
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                                    <div className="flex gap-2">
                                        <Button onClick={()=>deleteImage(image.id)} size="sm" variant="destructive">
                                        <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    </div>
                                </div>
                                ))}
                            </div>
                                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                <div className="text-lg font-medium mb-2">Upload New Images</div>
                                <div className="text-muted-foreground mb-4">
                                    Drag and drop your images here, or click to browse
                                </div>

                                {/* Hidden input */}
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    className="hidden"
                                    multiple
                                />

                                {/* Trigger button */}
                                <Button onClick={handleButtonClick} disabled={loading}>
                                    <Upload className="mr-2 h-4 w-4" />
                                    {loading ? "Uploading..." : "Choose Files"}
                                </Button>

                                {/* Preview uploaded images */}
                                {uploadedImages.length > 0 && (
                                    <div className="grid grid-cols-3 gap-4 mt-6">
                                    {uploadedImages.map((src, idx) => (
                                        <img
                                        key={idx}
                                        src={src}
                                        alt={`Uploaded ${idx}`}
                                        className="w-full h-32 object-cover rounded-lg"
                                        />
                                    ))}
                                    </div>
                                )}
                                </div>
                            </CardContent>
                        </Card>
                        </TabsContent>

                        <TabsContent value="reviews" className="space-y-6">
                        <Card>
                            <CardHeader>
                            <CardTitle>Customer Reviews</CardTitle>
                            <CardDescription>Recent reviews from your customers</CardDescription>
                            </CardHeader>
                            <CardContent>
                            <div className="space-y-6">
                                {recentReviews.map((review) => (
                                <div key={review.id} className="border-b border-border pb-6 last:border-b-0">
                                    <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <div className="font-medium">{review.users.full_name ?? ""}</div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-4 w-4 ${
                                            i < review.rating ? "text-yellow-500 fill-current" : "text-gray-300"
                                            }`}
                                        />
                                        ))}
                                    </div>
                                    </div>
                                    <p className="text-muted-foreground">{review.comment}</p>
                                </div>
                                ))}
                            </div>
                            </CardContent>
                        </Card>
                        </TabsContent>

                        <TabsContent value="settings" className="space-y-6">
                        <Card>
                            <CardHeader>
                            <CardTitle>Venue Settings</CardTitle>
                            <CardDescription>Configure your venue preferences and policies</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                            <div>
                                <Label htmlFor="cancellation">Cancellation Policy</Label>
                                <Textarea
                                id="cancellation"
                                placeholder="Describe your cancellation policy..."
                                rows={3}
                                className="mt-2"
                                />
                            </div>

                            <div>
                                <Label htmlFor="rules">Venue Rules</Label>
                                <Textarea
                                id="rules"
                                placeholder="List your venue rules and restrictions..."
                                rows={3}
                                className="mt-2"
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                <Label htmlFor="advance-booking">Advance Booking (days)</Label>
                                <Input id="advance-booking" type="number" placeholder="30" className="mt-2" />
                                </div>
                                <div>
                                <Label htmlFor="min-duration">Minimum Duration (hours)</Label>
                                <Input id="min-duration" type="number" placeholder="4" className="mt-2" />
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                                <div>
                                <div className="font-medium">Auto-approve bookings</div>
                                <div className="text-sm text-muted-foreground">
                                    Automatically approve bookings that meet your criteria
                                </div>
                                </div>
                                <Button variant="outline" size="sm">
                                Configure
                                </Button>
                            </div>

                            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                                <div>
                                <div className="font-medium">Instant booking</div>
                                <div className="text-sm text-muted-foreground">
                                    Allow customers to book instantly without approval
                                </div>
                                </div>
                                <Button variant="outline" size="sm">
                                Enable
                                </Button>
                            </div>
                            </CardContent>
                        </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            )
        }

      </div>
  )
}
