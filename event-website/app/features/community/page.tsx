import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, MessageSquare, Heart, Share2, MoreHorizontal } from "lucide-react"

export default function CommunityPage() {
  const posts = [
    {
      id: 1,
      author: "Alex Thompson",
      authorInitials: "AT",
      role: "Event Organizer",
      timestamp: "3 hours ago",
      content:
        "Just wrapped up an amazing tech conference! The venue was perfect and the team was incredibly helpful. Special thanks to the location admin for accommodating our last-minute changes. 🎉",
      likes: 24,
      comments: 8,
      shares: 3,
      tags: ["TechConference", "Success", "Gratitude"],
    },
    {
      id: 2,
      author: "Maria Rodriguez",
      authorInitials: "MR",
      role: "Venue Manager",
      timestamp: "6 hours ago",
      content:
        "Pro tip for event organizers: Always do a walkthrough of your venue at least 48 hours before your event. This helps identify any potential issues and ensures everything runs smoothly on the day!",
      likes: 18,
      comments: 12,
      shares: 7,
      tags: ["ProTip", "VenueManagement", "EventPlanning"],
    },
    {
      id: 3,
      author: "David Kim",
      authorInitials: "DK",
      role: "Customer",
      timestamp: "1 day ago",
      content:
        "Looking for recommendations for a wedding venue that can accommodate 150 guests in the downtown area. Budget is around $15k. Any suggestions from the community?",
      likes: 12,
      comments: 15,
      shares: 2,
      tags: ["Wedding", "VenueSearch", "Recommendations"],
    },
  ]

  const upcomingEvents = [
    {
      title: "Community Meetup",
      date: "March 20, 2024",
      attendees: 45,
      type: "Networking",
    },
    {
      title: "Venue Showcase",
      date: "March 25, 2024",
      attendees: 120,
      type: "Exhibition",
    },
    {
      title: "Event Planning Workshop",
      date: "April 2, 2024",
      attendees: 80,
      type: "Educational",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Community</h1>
              <p className="text-muted-foreground mt-1">
                Connect with event organizers, venue managers, and fellow community members
              </p>
            </div>
            <Button>Create Post</Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="feed" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="feed">Feed</TabsTrigger>
                <TabsTrigger value="discussions">Discussions</TabsTrigger>
                <TabsTrigger value="events">Events</TabsTrigger>
                <TabsTrigger value="resources">Resources</TabsTrigger>
              </TabsList>

              <TabsContent value="feed" className="space-y-6">
                {/* Create Post */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-accent" />
                      Share with the Community
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="What's on your mind? Share your experiences, ask questions, or offer advice..."
                      rows={3}
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Badge
                          variant="outline"
                          className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                        >
                          #EventPlanning
                        </Badge>
                        <Badge
                          variant="outline"
                          className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                        >
                          #VenueManagement
                        </Badge>
                        <Badge
                          variant="outline"
                          className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                        >
                          #Tips
                        </Badge>
                      </div>
                      <Button>Post</Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Posts Feed */}
                <div className="space-y-6">
                  {posts.map((post) => (
                    <Card key={post.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback>{post.authorInitials}</AvatarFallback>
                          </Avatar>

                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h4 className="font-semibold text-foreground">{post.author}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {post.role} • {post.timestamp}
                                </p>
                              </div>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>

                            <p className="text-foreground mb-4 leading-relaxed">{post.content}</p>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {post.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  #{tag}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-border">
                              <div className="flex items-center gap-6">
                                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
                                  <Heart className="h-4 w-4" />
                                  <span>{post.likes}</span>
                                </button>
                                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
                                  <MessageSquare className="h-4 w-4" />
                                  <span>{post.comments}</span>
                                </button>
                                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
                                  <Share2 className="h-4 w-4" />
                                  <span>{post.shares}</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="discussions" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Popular Discussions</CardTitle>
                    <CardDescription>Join ongoing conversations in the community</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer">
                        <h4 className="font-semibold mb-2">Best practices for hybrid events</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Discussion about managing both in-person and virtual attendees...
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>23 replies</span>
                          <span>156 views</span>
                          <span>Last reply 2h ago</span>
                        </div>
                      </div>
                      <div className="p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer">
                        <h4 className="font-semibold mb-2">Sustainable event planning tips</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          How to make your events more environmentally friendly...
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>18 replies</span>
                          <span>89 views</span>
                          <span>Last reply 4h ago</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="events" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Community Events</CardTitle>
                    <CardDescription>Join events organized by and for our community</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {upcomingEvents.map((event, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 border border-border rounded-lg"
                        >
                          <div>
                            <h4 className="font-semibold">{event.title}</h4>
                            <p className="text-sm text-muted-foreground">{event.date}</p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                {event.attendees} attending
                              </span>
                              <Badge variant="outline" className="text-xs">
                                {event.type}
                              </Badge>
                            </div>
                          </div>
                          <Button size="sm">Join Event</Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="resources" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Community Resources</CardTitle>
                    <CardDescription>Helpful guides and resources shared by the community</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 border border-border rounded-lg">
                        <h4 className="font-semibold mb-2">Event Planning Checklist</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Complete guide for planning successful events
                        </p>
                        <Button variant="outline" size="sm">
                          Download
                        </Button>
                      </div>
                      <div className="p-4 border border-border rounded-lg">
                        <h4 className="font-semibold mb-2">Venue Selection Guide</h4>
                        <p className="text-sm text-muted-foreground mb-3">Tips for choosing the perfect venue</p>
                        <Button variant="outline" size="sm">
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Community Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">2,847</div>
                  <div className="text-sm text-muted-foreground">Active Members</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">156</div>
                  <div className="text-sm text-muted-foreground">Posts This Week</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">23</div>
                  <div className="text-sm text-muted-foreground">Active Discussions</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Trending Topics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded hover:bg-muted cursor-pointer">
                  <span className="text-sm">#EventPlanning</span>
                  <Badge variant="secondary">42</Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded hover:bg-muted cursor-pointer">
                  <span className="text-sm">#VenueManagement</span>
                  <Badge variant="secondary">28</Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded hover:bg-muted cursor-pointer">
                  <span className="text-sm">#HybridEvents</span>
                  <Badge variant="secondary">19</Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded hover:bg-muted cursor-pointer">
                  <span className="text-sm">#Sustainability</span>
                  <Badge variant="secondary">15</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Featured Members</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">JD</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Jane Doe</p>
                    <p className="text-xs text-muted-foreground">Top Contributor</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Follow
                  </Button>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">BS</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Bob Smith</p>
                    <p className="text-xs text-muted-foreground">Event Expert</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Follow
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}