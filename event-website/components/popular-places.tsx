"use client"

import { useEffect, useState } from "react"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import axios from "axios"
import { toast } from "sonner"

export default function PopularPlaces() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [allPopularPlaces, setAllPopularPlaces] = useState<any[]>([])
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API

  const fetchPopularPlaces = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/v1/stats/most-popular`)
      
      setAllPopularPlaces(response.data)
    } catch (error) {
      toast.error("Failed To Fetch Locations")
      console.error("Error fetching Locations:", error)
    }
  }
  useEffect(() => {
    fetchPopularPlaces()
  }, [])
  
  return (
    <section className="w-full text-foreground">
      <div className="container px-4 md:px-6">
        {/* Title and Subtitle Section (Left-aligned) */}
        <div className="flex flex-col items-start space-y-4 mb-8 text-left">
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl">Popular Places</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Unleash your creativity and find the ideal setting to make your event unforgettable!
          </p>
        </div>
      
        <div className="relative w-full">
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-5 scrollbar-hide"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {allPopularPlaces.length > 0 ? (
              allPopularPlaces.map((place, index) => (
                <Link
                  key={index}
                  href={`/places/${place.id}`}
                  className="flex-shrink-0 min-w-[200px] max-w-[200px] rounded-lg overflow-hidden shadow-md bg-card text-card-foreground transition-transform duration-200 hover:scale-105"
                  style={{ scrollSnapAlign: "start" }}
                >
                  <Image
                    src={`${apiUrl}${place.images[0].image_url}` || "/placeholder.svg"}
                    width={200} // Adjusted width
                    height={120} // Adjusted height for smaller image
                    alt={place.name}
                    className="object-cover w-full aspect-[5/3]" // Adjusted aspect ratio
                  />
                  <div className="p-3 flex justify-between items-end"> {/* Adjusted padding */}
                    <div className="flex flex-col pr-2"> {/* Added right padding to prevent overlap */}
                      <span className="text-sm font-semibold text-foreground truncate max-w-[120px]"> {/* Smaller text, truncate, and max-width */}
                        {place.name}
                      </span>
                      <span className="text-xs text-muted-foreground">{place.state}</span>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            place.reviews && place.reviews.length > 0 && i < place.reviews[0].rating
                              ? "fill-yellow-500 text-yellow-500"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="w-full text-center text-muted-foreground text-lg py-12">
                No popular places found.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
