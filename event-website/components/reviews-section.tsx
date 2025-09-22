"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MessageCircle, ThumbsUp } from "lucide-react"
import { useState, useEffect } from "react"
import axios from "axios"

interface Review {
  id: number
  user_name: string
  rating: number
  comment: string
  created_at: string
  helpful_count?: number
  users: any
}

interface ReviewsSectionProps {
  locationId: number
}

export default function ReviewsSection({ locationId }: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [averageRating, setAverageRating] = useState(0)

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
    const fetchReviews = async () => {
      try {
        setLoading(true)
        const response = await axios.get(`${apiUrl}/api/v1/reviews/location/${locationId}`)
        setReviews(response.data || [])
        
        if (response.data.reviews && response.data.reviews.length > 0) {
          const avg =
            response.data.reviews.reduce((sum: number, review: Review) => sum + review.rating, 0) /
            response.data.reviews.length
          setAverageRating(Math.round(avg * 10) / 10)
        }
      } catch (error) {
        console.error("Failed to fetch reviews:", error)
      } finally {
        setLoading(false)
      }
  }
  
  useEffect(() => {
    fetchReviews()
  }, [locationId, apiUrl])

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star key={index} className={`w-4 h-4 ${index < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
    ))
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-6 bg-muted rounded w-1/4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded"></div>
                <div className="h-4 bg-muted rounded w-3/4"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-primary" />
              Reviews & Ratings
            </CardTitle>
            {reviews.length > 0 && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">{renderStars(Math.round(averageRating))}</div>
                <span className="font-semibold">{averageRating}</span>
                <span className="text-muted-foreground">({reviews.length} reviews)</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {reviews.length === 0 ? (
            <div className="text-center py-8">
              <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No reviews yet. Be the first to review this location!</p>
              <Button className="mt-4">Write a Review</Button>
            </div>
          ) : (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-border pb-6 last:border-b-0">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold">{review.users.full_name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1">{renderStars(review.rating)}</div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <Badge variant="outline">{review.rating}/5</Badge>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-3">{review.comment}</p>
                  {review.helpful_count && (
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <ThumbsUp className="w-4 h-4 mr-1" />
                        Helpful ({review.helpful_count})
                      </Button>
                    </div>
                  )}
                </div>
              ))}
              <div className="text-center">
                <Button variant="outline">Load More Reviews</Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
