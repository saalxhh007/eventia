"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Filter, Star, Edit, Trash2, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function MyReviewsPage() {
  const reviews = [
    {
      id: 1,
      venue: "Garden Venue",
      eventName: "Birthday Party",
      rating: 5,
      date: "2024-02-15",
      review:
        "Absolutely amazing venue! The staff was incredibly helpful and the garden setting was perfect for our celebration. Everything was clean, well-maintained, and the catering was exceptional.",
      venueResponse:
        "Thank you so much for your wonderful review! We're thrilled that you had such a great experience with us.",
      status: "published",
      helpful: 12,
    },
    {
      id: 2,
      venue: "Business Center",
      eventName: "Corporate Meeting",
      rating: 4,
      date: "2024-01-20",
      review:
        "Great facilities for business meetings. The AV equipment worked perfectly and the meeting rooms were professional. Only minor issue was parking availability.",
      venueResponse: null,
      status: "published",
      helpful: 8,
    },
    {
      id: 3,
      venue: "Historic Ballroom",
      eventName: "Anniversary Celebration",
      rating: 5,
      date: "2024-02-14",
      review:
        "The most beautiful venue for our anniversary! The historic architecture and elegant atmosphere made our celebration truly special. Highly recommend!",
      venueResponse: "We're so happy we could be part of your special day! Thank you for choosing us.",
      status: "published",
      helpful: 15,
    },
  ]

  const pendingReviews = [
    {
      id: 4,
      venue: "Convention Center",
      eventName: "Graduation Party",
      bookingDate: "2024-01-20",
      status: "pending",
    },
  ]

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-500 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Reviews</h1>
        <p className="text-muted-foreground mt-1">Manage your venue reviews and feedback</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Reviews</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">12</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2</span> this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">4.6</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+0.2</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Helpful Votes</CardTitle>
            <Star className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">35</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8</span> this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Reviews</CardTitle>
            <Star className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">1</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-yellow-600">Write now</span>
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="published" className="space-y-6">
        <TabsList>
          <TabsTrigger value="published">Published Reviews</TabsTrigger>
          <TabsTrigger value="pending">Pending Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="published" className="space-y-6">
          {/* Filters and Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search reviews..." className="pl-10" />
                </div>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Reviews List */}
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{review.venue}</h3>
                        <div className="flex items-center gap-1">{renderStars(review.rating)}</div>
                        <Badge className="bg-green-100 text-green-800">{review.status}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground mb-3">
                        {review.eventName} • {review.date} • {review.helpful} people found this helpful
                      </div>
                      <p className="text-foreground mb-4">{review.review}</p>

                      {review.venueResponse && (
                        <div className="bg-muted p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="text-xs">{review.venue[0]}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm font-medium">{review.venue} Response</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{review.venueResponse}</p>
                        </div>
                      )}
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Review
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete Review
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pending" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pending Reviews</CardTitle>
              <CardDescription>Write reviews for your recent bookings</CardDescription>
            </CardHeader>
            <CardContent>
              {pendingReviews.length > 0 ? (
                <div className="space-y-4">
                  {pendingReviews.map((pending) => (
                    <div key={pending.id} className="p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-lg">{pending.venue}</h4>
                          <p className="text-sm text-muted-foreground">
                            {pending.eventName} • {pending.bookingDate}
                          </p>
                        </div>
                        <Button>
                          <Star className="mr-2 h-4 w-4" />
                          Write Review
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Star className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <div className="text-lg font-medium mb-2">No Pending Reviews</div>
                  <div>You're all caught up! All your recent bookings have been reviewed.</div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
