"use client"

import Image from "next/image"
import Link from "next/link"
import { CheckCircle } from "lucide-react"
import assetsImages from "./../public/assets.js"

interface ExploreMegaMenuProps {
  isVisible: boolean
}

const images = assetsImages.exploreImages.map((image: any) => image.image)

export function ExploreMegaMenu({ isVisible }: ExploreMegaMenuProps) {
  if (!isVisible) return null

  return (
    <div
      className="fixed top-20 left-0 w-full h-[100vh] bg-[#C3B689] border-b border-custom-dark-teal shadow-xl z-40 transition-opacity duration-300 ease-in-out"
    >
      <div className="container h-full flex">
        <div className="w-1/2 h-full grid grid-cols-2 gap-8 p-8 border-r border-custom-dark-teal">
          <div className="flex flex-col justify-center">
            <h3 className="text-xl font-medium text-[#F6F4EF] mb-4">
              Features For Event Registration, Management and Data
            </h3>
            <ul className="space-y-2 text-[#171E2A] text-sm">
              <li>
                <Link
                  href="/features/registration"
                  className="flex items-center gap-2 hover:text-[#A6C5E5] transition-colors"
                >
                  <CheckCircle className="h-4 w-4 text-[#A6C5E5] flex-shrink-0" /> Online Registration & Ticketing
                </Link>
              </li>
              <li>
                <Link
                  href="/features/attendee-management"
                  className="flex items-center gap-2 hover:text-[#A6C5E5] transition-colors"
                >
                  <CheckCircle className="h-4 w-4 text-[#A6C5E5] flex-shrink-0" /> Attendee Management
                </Link>
              </li>
              <li>
                <Link
                  href="/features/session-speaker"
                  className="flex items-center gap-2 hover:text-[#A6C5E5] transition-colors"
                >
                  <CheckCircle className="h-4 w-4 text-[#A6C5E5] flex-shrink-0" /> Session & Speaker Management
                </Link>
              </li>
              <li>
                <Link
                  href="/features/analytics"
                  className="flex items-center gap-2 hover:text-[#A6C5E5] transition-colors"
                >
                  <CheckCircle className="h-4 w-4 text-[#A6C5E5] flex-shrink-0" /> Real-time Analytics & Reporting
                </Link>
              </li>
              <li>
                <Link
                  href="/features/register-venue"
                  className="flex items-center gap-2 hover:text-[#A6C5E5] transition-colors"
                >
                  <CheckCircle className="h-4 w-4 text-[#A6C5E5] flex-shrink-0" /> Register My Venue
                </Link>
              </li>
            </ul>
            <Link href="#" className="mt-6 text-[#A6C5E5] hover:underline transition-colors text-sm font-medium">
              Learn More about Management
            </Link>
          </div>

          {/* Column 2: Enhance Attendee Experience */}
          <div className="flex flex-col justify-center">
            <h3 className="text-xl font-medium text-[#F6F4EF] mb-4">Features To Enhance The Attendee Experience</h3>
            <ul className="space-y-2 text-[#171E2A] text-sm">
              <li>
                <Link
                  href="/features/personalized-agendas"
                  className="flex items-center gap-2 hover:text-[#A6C5E5] transition-colors"
                >
                  <CheckCircle className="h-4 w-4 text-[#A6C5E5] flex-shrink-0" /> Personalized Agendas
                </Link>
              </li>
              <li>
                <Link
                  href="/features/interactive-maps"
                  className="flex items-center gap-2 hover:text-[#A6C5E5] transition-colors"
                >
                  <CheckCircle className="h-4 w-4 text-[#A6C5E5] flex-shrink-0" /> Interactive Maps
                </Link>
              </li>
              <li>
                <Link
                  href="/features/qna-polling"
                  className="flex items-center gap-2 hover:text-[#A6C5E5] transition-colors"
                >
                  <CheckCircle className="h-4 w-4 text-[#A6C5E5] flex-shrink-0" /> Live Q&A and Polling
                </Link>
              </li>
              <li>
                <Link
                  href="/features/networking-tools"
                  className="flex items-center gap-2 hover:text-[#A6C5E5] transition-colors"
                >
                  <CheckCircle className="h-4 w-4 text-[#A6C5E5] flex-shrink-0" /> Networking Tools
                </Link>
              </li>
              <li>
                <Link
                  href="/features/post-event-surveys"
                  className="flex items-center gap-2 hover:text-[#A6C5E5] transition-colors"
                >
                  <CheckCircle className="h-4 w-4 text-[#A6C5E5] flex-shrink-0" /> Post-Event Surveys
                </Link>
              </li>
            </ul>
            <Link href="#" className="mt-6 text-[#A6C5E5] hover:underline text-sm font-medium">
              Learn More about Experience
            </Link>
          </div>
        </div>

        <div className="w-1/2 h-full flex flex-col gap-4 p-8 justify-center items-center">
          {
            images.map((src: any, index: any) => (
              <div className="relative w-full h-1/2 rounded-lg overflow-hidden shadow-md border border-custom-dark-teal">
                <Image
                  src={src}
                  alt="Event Registration"
                  fill
                  className="object-cover"
                />
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}
