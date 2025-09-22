import Link from "next/link"
import Image from "next/image" // Import Image component
import { Ticket, MessageSquare, Smartphone, Users } from 'lucide-react'
import assetsImages from "@/public/assets"

export default function FeatureBoxes() {
  return (
    <section className="w-full py-5 md:py-24 lg:py-32 bg-white text-foreground">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6">
          {/* First Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Link
              href="/features/registration"
              className="md:col-span-3 relative rounded-lg overflow-hidden shadow-md transition-transform duration-200 hover:scale-[1.02] group min-h-[250px] flex items-center justify-center"
            >
              <Image
                src={assetsImages.boxesImages[0].image}
                alt="Registration and Ticketing"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105 blur-sm"
              />
              <div className="absolute inset-0 bg-custom-peach/80 flex flex-col items-center justify-center text-center p-8 text-custom-dark-teal">
                <Ticket className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Registration and Ticketing</h3>
                <p className="text-sm max-w-md">
                  Streamline your event entry with easy online registration and secure ticketing solutions.
                </p>
              </div>
            </Link>
            {/* Box 2: Q&A (25%) */}
            <Link
              href="/features/qna"
              className="md:col-span-1 relative rounded-lg overflow-hidden shadow-md transition-transform duration-200 hover:scale-[1.02] group min-h-[250px] flex items-center justify-center"
            >
              <Image
                src={assetsImages.boxesImages[1].image}
                alt="Q&A Session"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-custom-rose-pink/80 flex flex-col items-center justify-center text-center p-8 text-custom-light-cream">
                <MessageSquare className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Q&A</h3>
                <p className="text-sm max-w-md">
                  Engage your audience with live Q&A sessions and interactive polling.
                </p>
              </div>
            </Link>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Box 3: Mobile App (25%) */}
            <Link
              href="/features/mobile-app"
              className="md:col-span-1 relative rounded-lg overflow-hidden shadow-md transition-transform duration-200 hover:scale-[1.02] group min-h-[250px] flex items-center justify-center"
            >
              <Image
                src="/placeholder.svg?height=400&width=400"
                alt="Mobile App"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105 blur-sm"
              />
              <div className="absolute inset-0 bg-custom-rose-pink/80 flex flex-col items-center justify-center text-center p-8 text-custom-dark-teal">
                <Smartphone className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Mobile App</h3>
                <p className="text-sm max-w-md">
                  Enhance attendee experience with a dedicated event mobile application.
                </p>
              </div>
            </Link>
            {/* Box 4: Community (75%) */}
            <Link
              href="/features/community"
              className="md:col-span-3 relative rounded-lg overflow-hidden shadow-md transition-transform duration-200 hover:scale-[1.02] group min-h-[250px] flex items-center justify-center"
            >
              <Image
                src={assetsImages.boxesImages[2].image}
                alt="Community"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105 blur-sm"
              />
              <div className="absolute inset-0 bg-custom-peach/80 flex flex-col items-center justify-center text-center p-8 text-custom-dark-teal">
                <Users className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Community</h3>
                <p className="text-sm max-w-md">
                  Foster connections and networking among your event participants.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
