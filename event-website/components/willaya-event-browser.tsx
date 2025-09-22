"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card" // Card and CardContent are imported but not used for category items
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import categoryCards from "../public/categories.js"

// Data for category cards
export default function WillayaEventBrowser() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 280 // Card width (250px) + gap (30px)
      if (direction === "left") {
        scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" })
      } else {
        scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
      }
    }
  }

  return (
    <section className="w-full py-3 md:py-12 lg:py-24 bg-white text-foreground">
      <div className="container px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text and Buttons */}
        <div className="flex flex-col items-start space-y-4 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-tight">
            Explore Locations To Host Your Events
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl">
            Discover a variety of unique venues perfect for any occasion, from intimate gatherings to grand
            celebrations. Unleash your creativity and find the ideal setting to make your event unforgettable!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto pt-2">
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2 text-base rounded-full">
              <Link href="/site-map">Discover Locations</Link>
            </Button>
            <Link
              href="/events"
              className="inline-flex items-center justify-center px-6 py-2 text-base font-medium text-primary hover:underline underline-offset-4 transition-colors"
            >
              View all locations
            </Link>
          </div>
        </div>

        {/* Right Column: Category Slider */}
        <div className="relative w-full">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-custom-peach/70 hover:bg-custom-peach text-custom-dark-teal rounded-full p-2 shadow-md"
            aria-label="Previous category"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto py-4 gap-6 scrollbar-hide"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {categoryCards.map((category, index) => (
              <Link
                key={index}
                href={category.link}
                className="flex-shrink-0 min-w-[250px] max-w-[250px] h-[200px] relative rounded-lg overflow-hidden shadow-md border border-custom-dark-teal group"
                style={{ scrollSnapAlign: "start" }}
              >
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                  <div className="flex justify-between items-center w-full">
                    <span className="text-white text-lg font-semibold">{category.name}</span>
                    <ChevronRight className="h-6 w-6 text-white group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-custom-peach/70 hover:bg-custom-peach text-custom-dark-teal rounded-full p-2 shadow-md"
            aria-label="Next category"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </section>
  )
}
