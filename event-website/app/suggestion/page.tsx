"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState, useRef, useEffect } from "react" // Import useEffect
import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Dialog, DialogTrigger } from "@/components/ui/dialog" // Import Dialog components
import { AuthDialog } from "@/components/auth-dialog" // Import AuthDialog
import { Label } from "@radix-ui/react-label"
import { Textarea } from "@/components/ui/textarea"
import Navbar from "@/components/navbar"
import assetsImages from "@/public/assets"
import axios from "axios"
import { useSelector } from "react-redux"
import { RootState } from "@/store"


const mockFilters = ["All", "Wedding", "Party", "Conference", "Exhibition", "Concert", "Sports"]

export default function SuggestionPage() {
  const [locations, setLocations] = useState<any[]>([])
  const [personalizedLocations, setPersonalizedLocations] = useState<any[]>([])
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // axios.post(`${apiUrl}/api/v1/feedbacks`, {})
  }

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 270 // Card width (250px) + gap (20px)
      if (direction === "left") {
        scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" })
      } else {
        scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
      }
    }
  }

  const filteredLocations = locations.filter((location) =>
    location.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const fetchLocations = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/v1/stats/most-popular`)
      setLocations(response.data)
    } catch (error) {
      console.error("Error fetching Locations:", error)
    }
  }
  
  const fetchpersonalizedLocations = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/v1/venues/get/venues-suggestions`, {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      })
      setPersonalizedLocations(response.data)
    } catch (error) {
      console.error("Error fetching Personalized Locations:", error)
    }
  }

  useEffect(() => {
    fetchLocations()
    if (accessToken) {
      fetchpersonalizedLocations()
    }
  }, [])

  useEffect(() => {
    if (accessToken) {
      fetchpersonalizedLocations()
    }
  }, [accessToken])
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 bg-white text-foreground">
        <div className="container px-4 md:px-6 space-y-8">
          <Navbar />
          <section className="grid grid-cols-1 md:grid-cols-2 gap-2 items-center mb-12">
            {/* Left Column: Image with Text */}
            <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg border border-custom-dark-teal">
              <Image
                src={assetsImages.suggessionImages[0].image}
                alt="Event Planning Feedback"
                fill
                className="object-cover blur-sm"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-custom-dark-teal/60 flex flex-col items-center justify-center text-center p-6 text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">Your Voice Matters!</h2>
                <p className="text-base md:text-lg max-w-md">
                  Help us improve by sharing your thoughts and suggestions.
                </p>
              </div>
            </div>

            {/* Right Column: Feedback Form */}
            <div className="text-card-foreground rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-4 text-center">Share Your Feedback</h3>
              <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="feedback-name">Name (Optional)</Label>
                  <Input id="feedback-name" placeholder="Your Name" className="bg-input" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="feedback-email">Email (Optional)</Label>
                  <Input
                    id="feedback-email"
                    type="email"
                    placeholder="your@example.com"
                    className="bg-input"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="feedback-message">Your Feedback</Label>
                  <Textarea
                    id="feedback-message"
                    placeholder="Tell us what you think..."
                    rows={5}
                    required
                    className="bg-input"
                  />
                </div>
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Submit Feedback
                </Button>
              </form>
            </div>
          </section>
          <section className="flex justify-center">
            <Input
              type="search"
              placeholder="Search for locations or events..."
              className="w-full max-w-2xl border-none outline-none text-card-foreground shadow-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </section>

          <section className="flex flex-wrap justify-center gap-3">
            {mockFilters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                onClick={() => setActiveFilter(filter)}
                className={`${
                  activeFilter === filter
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-custom-light-cream text-foreground hover:bg-custom-peach/20"
                }`}
              >
                {filter}
              </Button>
            ))}
          </section>

          <section className="relative w-full">
            <h2 className="text-2xl font-bold mb-6 text-center md:text-left">Locations</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scroll("left")}
              disabled={filteredLocations.length === 0}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-custom-peach/70 hover:bg-custom-peach text-custom-dark-teal rounded-full p-2 shadow-md"
              aria-label="Previous location"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            <div
              ref={scrollContainerRef}
              className="flex overflow-x-auto py-4 gap-5 scrollbar-hide"
              style={{ scrollSnapType: "x mandatory" }}
            >
              {filteredLocations.length > 0 ? (
                filteredLocations.map((location) => (
                  <Link
                    key={location.id}
                    href={`/locations/${location.id}`}
                    className="flex-shrink-0 min-w-[250px] max-w-[250px] h-[200px] relative rounded-lg overflow-hidden shadow-md border border-custom-dark-teal group"
                    style={{ scrollSnapAlign: "start" }}
                  >
                    <Image
                      src={location.image || "/placeholder.svg"}
                      alt={location.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 250px"
                      priority={false}
                      className="object-cover transition-transform duration-300 group-hover:scale-105 blur-sm"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                      <span className="text-white text-lg font-semibold">{location.name}</span>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="w-full text-center text-muted-foreground text-lg py-12">
                  No locations found for your search.
                </div>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => scroll("right")}
              disabled={filteredLocations.length === 0}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-custom-peach/70 hover:bg-custom-peach text-custom-dark-teal rounded-full p-2 shadow-md"
              aria-label="Next location"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </section>

          <section className="text-center md:text-left">
            <h2 className="text-2xl font-bold mb-4">Personalized Suggestions</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto md:mx-0">
              Based on your preferences, past attendance, or interests, here are some events we think you'll love.
            </p>
            {!isAuthenticated ?
              (
                <div>
                  <div className="mt-6">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                          Login to See Personalized Suggestions
                        </Button>
                      </DialogTrigger>
                      <AuthDialog />
                    </Dialog>
                  </div>
                </div>
              )
              :
              <div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => scroll("left")}
                  disabled={filteredLocations.length === 0}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-custom-peach/70 hover:bg-custom-peach text-custom-dark-teal rounded-full p-2 shadow-md"
                  aria-label="Previous location"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>

                <div
                  ref={scrollContainerRef}
                  className="flex overflow-x-auto py-4 gap-5 scrollbar-hide"
                  style={{ scrollSnapType: "x mandatory" }}
                >
                  {personalizedLocations.length > 0 ? (
                    filteredLocations.map((location) => (
                      <Link
                        key={location.id}
                        href={`/locations/${location.id}`}
                        className="flex-shrink-0 min-w-[250px] max-w-[250px] h-[200px] relative rounded-lg overflow-hidden shadow-md border border-custom-dark-teal group"
                        style={{ scrollSnapAlign: "start" }}
                      >
                        <Image
                          src={location.image || "/placeholder.svg"}
                          alt={location.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 250px"
                          priority={false}
                          className="object-cover transition-transform duration-300 group-hover:scale-105 blur-sm"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                          <span className="text-white text-lg font-semibold">{location.name}</span>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="w-full text-center text-muted-foreground text-lg py-12">
                      No suggession available for now
                    </div>
                  )}
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => scroll("right")}
                  disabled={filteredLocations.length === 0}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-custom-peach/70 hover:bg-custom-peach text-custom-dark-teal rounded-full p-2 shadow-md"
                  aria-label="Next location"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>
            }
          </section>

          {/* Fifth Row: Trending Events */}
          <section className="text-center md:text-left">
            <h2 className="text-2xl font-bold mb-4">Trending Events</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto md:mx-0">
              Highlight popular events in your area or within your network that are gaining traction.
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
