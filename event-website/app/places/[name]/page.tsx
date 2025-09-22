"use client"

import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  MapPin,
  Users,
  Star,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  Wifi,
  Car,
  Coffee,
  Music,
  Camera,
  Shield,
  Clock,
  Phone,
  Mail,
  Calendar,
  ThumbsUp,
  Upload,
  X,
  AlertTriangle,
  MessageSquare,
} from "lucide-react"
import axios from "axios"
import { useDispatch } from "react-redux"
import { setLocation } from "@/store/slices/location.slice"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@radix-ui/react-dialog"
import { DialogHeader } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@radix-ui/react-label"
import { Input } from "@/components/ui/input"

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
  images: Images[]
}

interface Images {
  id: number
  image_url: string
  title: string
  is_cover: boolean
  created_at: string
  venue_id: number
}

interface Review {
  id: number
  user_name: string
  rating: number
  comment: string
  created_at: string
  helpful_count?: number
  users: any
}

const amenityIcons: { [key: string]: any } = {
  WiFi: Wifi,
  Parking: Car,
  Catering: Coffee,
  "Sound System": Music,
  Photography: Camera,
  Security: Shield,
}

export default function LocatoionDetailPage() {  
  const router = useRouter();
  const dispatch = useDispatch();
  const pathname = usePathname();
  const locationId = pathname?.split("/").pop();
  const [loading, setLoading] = useState(true);
  const [venue, setVenue] = useState<Location>(); // Venue can be undefined
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [showComplaintForm, setShowComplaintForm] = useState(false)
  const [reviewForm, setReviewForm] = useState({
    rating: 0,
    comment: "",
    image: null as File | null,
  })
  const [complaintForm, setComplaintForm] = useState({
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API;
  
  const fetchLocation = () => {
    setLoading(true)
    axios.get(`${apiUrl}/api/v1/venues/${locationId}`)
    .then((response) => {
      setVenue(response.data)
    })
    .catch((err) => {
        console.error(err)
    })
    .finally(() => {
        setLoading(false)
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setReviewForm({ ...reviewForm, image: file })
    }
  }
  
  const placeReservation = () => {
    if (venue) {
      router.push("/booking")
      dispatch(setLocation(venue))
    } else {
      console.error("Venue is not defined")
    }
  }

  const nextImage = () => {
    if (venue?.images) {
      setCurrentImageIndex((prev) => (prev + 1) % venue.images.length)
    }
  }

  const prevImage = () => {
    if (venue?.images) {
      setCurrentImageIndex((prev) => (prev - 1 + venue.images.length) % venue.images.length)
    }
  }

  const averageRating =
    reviews.length > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (reviewForm.rating === 0 || !reviewForm.comment.trim()) return

    setIsSubmitting(true)

    setTimeout(() => {
      const newReview: Review = {
        id: reviews.length + 1,
        user_name: "Current User",
        rating: reviewForm.rating,
        comment: reviewForm.comment,
        created_at: new Date().toISOString(),
        helpful_count: 0,
        users: {},
      }

      setReviews([newReview, ...reviews])
      setReviewForm({ rating: 0, comment: "", image: null })
      setShowReviewForm(false)
      setIsSubmitting(false)
    }, 1000)
  }

  const handleComplaintSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!complaintForm.subject.trim() || !complaintForm.message.trim()) return

    setIsSubmitting(true)

    setTimeout(() => {
      setComplaintForm({ subject: "", message: "" })
      setShowComplaintForm(false)
      setIsSubmitting(false)

      alert("Complaint submitted successfully!")
    }, 1000)
  }

  useEffect(() => {
    if (!locationId) return
    fetchLocation()
    axios.post(`${apiUrl}/api/v1/stats/log-most-popular`, {
      venue_id: Number(locationId),
    }).catch(err => {
      console.error("Failed to log visit:", err)
    })
    // fetchSuggestedLocations()
  }, [locationId])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!location) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Location not found</h1>
          <p className="text-muted-foreground">The requested venue could not be found.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        {(venue?.images.length ?? 0) > 0 && (
          <>
            <img
              src={`${apiUrl}${venue?.images[currentImageIndex].image_url}` || "/placeholder.svg"}
              alt={venue?.images[currentImageIndex].title}
              className="w-full h-full object-cover"
            />

            {(venue?.images.length ?? 0) > 1 && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            )}

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {venue?.images.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentImageIndex ? "bg-white" : "bg-white/50"
                  }`}
                  onClick={() => setCurrentImageIndex(index)}
                />
              ))}
            </div>

            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="bg-white/90 hover:bg-white"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
              </Button>
              <Button variant="outline" size="icon" className="bg-white/90 hover:bg-white">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  {venue?.category}
                </Badge>
                {venue?.is_available && (
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    Available
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{venue?.name}</h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>
                    {venue?.address}, {venue?.municipality}, {venue?.district}, {venue?.state}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>Up to {venue?.capacity} guests</span>
                </div>
              </div>
              {reviews.length > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{averageRating.toFixed(1)}</span>
                  </div>
                  <span className="text-muted-foreground">({reviews.length} reviews)</span>
                </div>
              )}
            </div>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-3">About this venue</h2>
                <p className="text-muted-foreground leading-relaxed">{venue?.description}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Array.isArray(venue?.amenities) && venue.amenities.length > 0 ? (
                        venue.amenities.map((amenity, index) => {
                          const IconComponent = amenityIcons[amenity] || Clock;
                          return (
                            <div key={index} className="flex items-center gap-3">
                              <IconComponent className="h-5 w-5 text-primary" />
                              <span className="text-foreground">{amenity}</span>
                            </div>
                          );
                        })
                      ) : (
                        <span className="text-muted-foreground">No amenities available</span>
                      )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Reviews</h2>
                  <div className="flex items-center gap-3">
                    {reviews.length > 0 && (
                      <div className="flex items-center gap-2">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-lg">{averageRating.toFixed(1)}</span>
                        <span className="text-muted-foreground">({reviews.length} reviews)</span>
                      </div>
                    )}
                    <Dialog open={showReviewForm} onOpenChange={setShowReviewForm}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Star className="h-4 w-4 mr-2" />
                          Write Review
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Write a Review</DialogTitle>
                          <DialogDescription>Share your experience with this venue</DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleReviewSubmit} className="space-y-4">
                          <div>
                            <Label htmlFor="rating">Rating</Label>
                            <div className="flex items-center gap-1 mt-2">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                                  className="p-1"
                                >
                                  <Star
                                    className={`h-6 w-6 ${
                                      star <= reviewForm.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <Label htmlFor="comment">Comment</Label>
                            <Textarea
                              id="comment"
                              placeholder="Share your experience..."
                              value={reviewForm.comment}
                              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                              className="mt-2"
                              rows={4}
                            />
                          </div>

                          <div>
                            <Label htmlFor="image">Add Photo (Optional)</Label>
                            <div className="mt-2">
                              <Input
                                id="image"
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                              />
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => document.getElementById("image")?.click()}
                                className="w-full"
                              >
                                <Upload className="h-4 w-4 mr-2" />
                                {reviewForm.image ? reviewForm.image.name : "Upload Photo"}
                              </Button>
                              {reviewForm.image && (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setReviewForm({ ...reviewForm, image: null })}
                                  className="mt-2"
                                >
                                  <X className="h-4 w-4 mr-1" />
                                  Remove
                                </Button>
                              )}
                            </div>
                          </div>

                          <div className="flex gap-3 pt-4">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setShowReviewForm(false)}
                              className="flex-1"
                            >
                              Cancel
                            </Button>
                            <Button
                              type="submit"
                              disabled={reviewForm.rating === 0 || !reviewForm.comment.trim() || isSubmitting}
                              className="flex-1"
                            >
                              {isSubmitting ? "Submitting..." : "Submit Review"}
                            </Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>

                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-border last:border-b-0 pb-6 last:pb-0">
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarFallback>
                            {review.user_name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold">{review.user_name}</span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {new Date(review.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-muted-foreground mb-3 leading-relaxed">{review.comment}</p>
                          {review.helpful_count && (
                            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                              <ThumbsUp className="h-4 w-4 mr-1" />
                              Helpful ({review.helpful_count})
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Have an Issue?</h2>
                  <Dialog open={showComplaintForm} onOpenChange={setShowComplaintForm}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Submit Complaint
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Submit a Complaint</DialogTitle>
                        <DialogDescription>Let us know about any issues you've experienced</DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleComplaintSubmit} className="space-y-4">
                        <div>
                          <Label htmlFor="subject">Subject</Label>
                          <Input
                            id="subject"
                            placeholder="Brief description of the issue"
                            value={complaintForm.subject}
                            onChange={(e) => setComplaintForm({ ...complaintForm, subject: e.target.value })}
                            className="mt-2"
                            maxLength={150}
                          />
                          <p className="text-xs text-muted-foreground mt-1">
                            {complaintForm.subject.length}/150 characters
                          </p>
                        </div>

                        <div>
                          <Label htmlFor="message">Message</Label>
                          <Textarea
                            id="message"
                            placeholder="Please provide detailed information about your complaint..."
                            value={complaintForm.message}
                            onChange={(e) => setComplaintForm({ ...complaintForm, message: e.target.value })}
                            className="mt-2"
                            rows={5}
                          />
                        </div>

                        <div className="flex gap-3 pt-4">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setShowComplaintForm(false)}
                            className="flex-1"
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            disabled={!complaintForm.subject.trim() || !complaintForm.message.trim() || isSubmitting}
                            className="flex-1"
                          >
                            {isSubmitting ? "Submitting..." : "Submit Complaint"}
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>If you've experienced any issues with this venue, please let us know.</p>
                  <p className="text-sm mt-1">We take all complaints seriously and will investigate promptly.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-foreground mb-1">{venue?.price.toLocaleString()} DA</div>
                  <div className="text-muted-foreground">per event</div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Capacity</span>
                    <span className="font-semibold">{venue?.capacity} guests</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Category</span>
                    <span className="font-semibold">{venue?.category}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Availability</span>
                    <Badge variant={venue?.is_available ? "default" : "secondary"}>
                      {venue?.is_available ? "Available" : "Unavailable"}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full" size="lg" disabled={!venue?.is_available} onClick={placeReservation}>
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Now
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" size="lg">
                    <Phone className="h-4 w-4 mr-2" />
                    Contact Venue
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" size="lg">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </div>

                <Separator className="my-6" />

                <div className="text-center text-sm text-muted-foreground">
                  <p>Free cancellation up to 48 hours before event</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}