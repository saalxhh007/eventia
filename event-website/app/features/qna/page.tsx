import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, MessageCircle, ThumbsUp, Clock } from "lucide-react"

export default function QnAPage() {
  const questions = [
    {
      id: 1,
      title: "What is the refund policy for event cancellations?",
      content:
        "I need to understand the terms and conditions for getting a refund if I need to cancel my event booking.",
      author: "Sarah Johnson",
      authorInitials: "SJ",
      timestamp: "2 hours ago",
      category: "Booking",
      upvotes: 12,
      answers: 3,
      status: "answered",
    },
    {
      id: 2,
      title: "How do I modify my venue booking details?",
      content: "I've already booked a venue but need to change the date and number of attendees. What's the process?",
      author: "Mike Chen",
      authorInitials: "MC",
      timestamp: "5 hours ago",
      category: "Venue Management",
      upvotes: 8,
      answers: 1,
      status: "pending",
    },
    {
      id: 3,
      title: "Are there group discounts available for large events?",
      content: "Planning a corporate event for 200+ people. Do you offer any bulk pricing or group discounts?",
      author: "Emily Davis",
      authorInitials: "ED",
      timestamp: "1 day ago",
      category: "Pricing",
      upvotes: 15,
      answers: 5,
      status: "answered",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Questions & Answers</h1>
              <p className="text-muted-foreground mt-1">Get help from the community and our support team</p>
            </div>
            <Button>Ask Question</Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search questions..." className="pl-10" />
                  </div>
                  <Button variant="outline">Filter</Button>
                </div>
              </CardContent>
            </Card>

            {/* Ask Question Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-accent" />
                  Ask a Question
                </CardTitle>
                <CardDescription>Can't find what you're looking for? Ask the community</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Input placeholder="Question title..." />
                </div>
                <div className="space-y-2">
                  <Textarea placeholder="Describe your question in detail..." rows={4} />
                </div>
                <div className="flex gap-2">
                  <Button>Post Question</Button>
                  <Button variant="outline">Save Draft</Button>
                </div>
              </CardContent>
            </Card>

            {/* Questions List */}
            <div className="space-y-4">
              {questions.map((question) => (
                <Card key={question.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant={question.status === "answered" ? "default" : "secondary"}>
                            {question.category}
                          </Badge>
                          <Badge variant={question.status === "answered" ? "default" : "outline"}>
                            {question.status === "answered" ? "Answered" : "Pending"}
                          </Badge>
                        </div>

                        <h3 className="text-lg font-semibold text-foreground mb-2 hover:text-accent cursor-pointer">
                          {question.title}
                        </h3>

                        <p className="text-muted-foreground mb-4 line-clamp-2">{question.content}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className="text-xs">{question.authorInitials}</AvatarFallback>
                              </Avatar>
                              <span>{question.author}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{question.timestamp}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <ThumbsUp className="h-4 w-4" />
                              <span>{question.upvotes}</span>
                            </div>
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <MessageCircle className="h-4 w-4" />
                              <span>{question.answers} answers</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Popular Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded hover:bg-muted cursor-pointer">
                  <span className="text-sm">Booking</span>
                  <Badge variant="secondary">24</Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded hover:bg-muted cursor-pointer">
                  <span className="text-sm">Venue Management</span>
                  <Badge variant="secondary">18</Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded hover:bg-muted cursor-pointer">
                  <span className="text-sm">Pricing</span>
                  <Badge variant="secondary">12</Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded hover:bg-muted cursor-pointer">
                  <span className="text-sm">Technical Support</span>
                  <Badge variant="secondary">9</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Community Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">1,247</div>
                  <div className="text-sm text-muted-foreground">Total Questions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">892</div>
                  <div className="text-sm text-muted-foreground">Answered</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">3,456</div>
                  <div className="text-sm text-muted-foreground">Community Members</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p className="text-muted-foreground">Can't find an answer? Our support team is here to help.</p>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}