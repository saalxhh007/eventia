"use client"

import dynamic from "next/dynamic"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Home } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"

const LeafletMap = dynamic(() => import("@/components/LeafletMap"), { ssr: false })

const topLocations = [
  { name: "Algiers", coords: [36.7538, 3.0588] as [number, number] },
  { name: "Oran", coords: [35.6971, -0.6308] as [number, number] },
  { name: "Constantine", coords: [36.365, 6.6147] as [number, number] },
  { name: "Tlemcen", coords: [34.8783, -1.315] as [number, number] },
]

export default function SiteMapPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [center, setCenter] = useState<[number, number]>([28.0339, 1.6596]) // Algeria center
  const [zoom, setZoom] = useState(5)

  const handleSearch = () => {
    const match = topLocations.find((loc) =>
      loc.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    if (match) {
      setCenter(match.coords)
      setZoom(10)
    } else {
      alert("Location not found")
    }
  }

  const handleLocationClick = (coords: [number, number]) => {
    setCenter(coords)
    setZoom(10)
  }

  return (
    <div>
      <Navbar/>
      <div className="flex flex-col min-h-screen">
        <main className="flex-1 bg-custom-light-cream text-foreground">
          <section className="relative w-full h-screen">
            <div className="absolute inset-0">
              <LeafletMap center={center} zoom={zoom} locations={topLocations} />
            </div>
            <div className="absolute inset-0 bg-black/10" />

            <div className="absolute top-6 left-6 z-10 flex flex-col md:flex-row items-center gap-4">
              {/* Search Bar */}
              <div className="flex items-center bg-white rounded-lg shadow-lg px-3 py-1 max-w-md w-full">
                <Input
                  type="search"
                  placeholder="Search locations on map..."
                  className="flex-1 border-none rounded-full focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent text-foreground h-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") handleSearch()
                  }}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleSearch}
                  className="text-custom-dark-teal hover:bg-custom-peach/20 h-8 w-8"
                  aria-label="Search map"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </div>

              {/* Location Buttons */}
              <div className="flex gap-2">
                {topLocations.map((loc, index) => (
                  <button
                    key={index}
                    onClick={() => handleLocationClick(loc.coords)}
                    className="flex-shrink-0 whitespace-nowrap bg-white text-custom-dark-teal text-sm px-2 py-1 rounded-full shadow-md hover:bg-custom-peach/20 transition-colors border"
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
            </div>
          </section>
        </main>

        <div className="fixed bottom-6 right-6 z-50">
          <Link href="/" passHref>
            <Button
              size="icon"
              className="rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 h-14 w-14"
              aria-label="Go to home page"
            >
              <Home className="h-8 w-8" />
            </Button>
          </Link>
        </div>
    </div>
    </div>
  )
}