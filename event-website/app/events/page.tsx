"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { BookMarked, Loader2 } from "lucide-react"
import { useState, useMemo, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import axios from "axios"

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
const algerianWillayas = [
  "Adrar",
  "Chlef",
  "Laghouat",
  "Oum El Bouaghi",
  "Batna",
  "Béjaïa",
  "Biskra",
  "Béchar",
  "Blida",
  "Bouira",
  "Tamanrasset",
  "Tébessa",
  "Tlemcen",
  "Tiaret",
  "Tizi Ouzou",
  "Algiers",
  "Djelfa",
  "Jijel",
  "Sétif",
  "Saïda",
  "Skikda",
  "Sidi Bel Abbès",
  "Annaba",
  "Guelma",
  "Constantine",
  "Médéa",
  "Mostaganem",
  "M'Sila",
  "Mascara",
  "Ouargla",
  "Oran",
  "El Bayadh",
  "Illizi",
  "Bordj Bou Arréridj",
  "Boumerdès",
  "El Tarf",
  "Tindouf",
  "Tissemsilt",
  "El Oued",
  "Khenchela",
  "Souk Ahras",
  "Tipaza",
  "Mila",
  "Aïn Defla",
  "Naâma",
  "Aïn Témouchent",
  "Ghardaïa",
  "Relizane",
]

const eventCategories = ["all", "wedding", "party", "conference", "Exhibition", "Concert", "sport", "cultural"]

// helper
const getRandomItems = (arr: string[], count: number, exclude: string[] = []) => {
  const availableItems = arr.filter((item) => !exclude.includes(item))
  const shuffled = availableItems.sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

export default function EventsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const category = searchParams.get("category") || "all"

  const [locations, setLocations] = useState<Location[]>([])
  const [willayaSearchTerm, setWillayaSearchTerm] = useState("")
  const [randomWillayas, setRandomWillayas] = useState<string[]>([])
  const [selectedWillayas, setSelectedWillayas] = useState<string[]>([])
  const [minCapacity, setMinCapacity] = useState<number | string>("")
  const [isLoading, setIsLoading] = useState(true)

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API

  const fetchLocations = (cat: string) => {
    setIsLoading(true)
    const query = cat !== "all" ? `?category=${cat}` : ""
    axios
      .get(`${apiUrl}/api/v1/venues${query}`)
      .then((res) => setLocations(res.data))
      .catch(console.error)
      .finally(() => setIsLoading(false))
  }

  useEffect(() => {
    fetchLocations(category)
  }, [category])

  useEffect(() => {
    const filteredWillayas = algerianWillayas.filter((w) =>
      w.toLowerCase().includes(willayaSearchTerm.toLowerCase())
    )
    setRandomWillayas(getRandomItems(filteredWillayas, 3, selectedWillayas))
  }, [willayaSearchTerm, selectedWillayas])

  const handleWillayaToggle = (willaya: string) => {
    setSelectedWillayas((prev) =>
      prev.includes(willaya) ? prev.filter((w) => w !== willaya) : [...prev, willaya]
    )
  }

  const filteredLocations = useMemo(() => {
    return locations.filter((location) => {
      const matchesCategory =
        category.toLowerCase() === "all" || location.category.toLowerCase() === category.toLowerCase()
      const matchesWillaya = selectedWillayas.length === 0 || selectedWillayas.includes(location.state)
      const matchesCapacity = minCapacity === "" || location.capacity >= Number(minCapacity)
      return matchesCategory && matchesWillaya && matchesCapacity
    })
  }, [locations, category, selectedWillayas, minCapacity])

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {isLoading ? (
        <div className="flex justify-center items-center min-h-[50vh]">
          <Loader2 className="animate-spin h-8 w-8" />
        </div>
      ) : (
        <main className="flex-1 flex flex-col md:flex-row text-foreground">
          {/* Sidebar Filters */}
          <aside className="w-12 md:w-1/4 p-6 border-b md:border-r flex flex-col gap-6">
            <h2 className="text-2xl font-bold mb-4">Filters</h2>

            {/* Category */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Filter by Category</h3>
              <Select
                value={category}
                onValueChange={(val) => router.push(`/events?category=${val}`)}
              >
                <SelectTrigger className="w-full bg-input text-foreground border-custom-dark-teal">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent className="bg-popover text-popover-foreground border-custom-dark-teal">
                  {eventCategories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Willayas */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Filter by Willayas</h3>
              <Input
                type="search"
                placeholder="Search Willaya..."
                value={willayaSearchTerm}
                onChange={(e) => setWillayaSearchTerm(e.target.value)}
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedWillayas.map((w) => (
                  <Button key={w} variant="default" onClick={() => handleWillayaToggle(w)}>
                    {w}
                  </Button>
                ))}
                {randomWillayas.map((w) => (
                  <Button key={w} variant="outline" onClick={() => handleWillayaToggle(w)}>
                    {w}
                  </Button>
                ))}
              </div>
            </div>

            {/* Capacity */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Filter by Capacity</h3>
              <Input
                type="number"
                placeholder="Min Capacity"
                value={minCapacity}
                min={1}
                onChange={(e) => setMinCapacity(e.target.value)}
              />
            </div>
          </aside>

          {/* Locations */}
          <section className="w-full md:w-3/4 p-6">
            <h2 className="text-2xl font-bold mb-6">Available Locations</h2>
            {filteredLocations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLocations.map((location) => (
                  <Card key={location.id} className="rounded-lg overflow-hidden">
                    <Link href={`/places/${location.id}`}>
                      <Image
                        src={location.images?.find((i) => i.is_cover)?.image_url || "/placeholder.svg"}
                        width={400}
                        height={250}
                        alt={location.name}
                        className="rounded-t-lg object-cover w-full aspect-[3/2]"
                      />
                    </Link>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link href={`/places/${location.id}`} className="font-semibold hover:underline">
                            {location.name}
                          </Link>
                          <p className="text-sm text-muted-foreground">{location.state}</p>
                        </div>
                        <BookMarked className="h-5 w-5" />
                      </div>
                      <p className="text-sm">
                        Capacity: {location.capacity} |{" "}
                        {location.is_available ? "Available" : "Not Available"}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center text-muted-foreground text-lg py-12">
                No locations found matching your filters.
              </div>
            )}
          </section>
        </main>
      )}
      <Footer />
    </div>
  )
}
