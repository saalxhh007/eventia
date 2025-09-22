"use client"

import Link from "next/link"
import { BookMarkedIcon, ChartLineIcon, ChevronDown, Coins, FileCheck, ListOrdered, LogOut, MapPinnedIcon, Mountain, Search, Settings, ShoppingCart, User } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { AuthDialog } from "./auth-dialog"
import { ExploreMegaMenu } from "./explore-mega-menu"
import { useState, useRef, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "@/store"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"
import { useRouter } from "next/navigation"
import { logout } from "@/store/slices/auth.slice"
import axios from "axios"
import { toast } from "sonner"

export default function Navbar() {
  const dispatch = useDispatch()
  const router = useRouter()
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)
  const user = useSelector((state: RootState) => state.auth.user)
  const role = useSelector((state: RootState) => state.auth.role)
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)
  const [isExploreMenuVisible, setIsExploreMenuVisible] = useState(false)
  const [showSearchBar, setShowSearchBar] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsExploreMenuVisible(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsExploreMenuVisible(false)
    }, 150)
  }

  const toggleSearchBar = () => {
    setShowSearchBar((prev) => !prev)
  }

  const handleLogout = () => {
        dispatch(logout())
        toast.success("Logout Successfully!")
        router.push("/")
    const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
    axios.post(`${apiUrl}/api/v1/auth/logout`, {}, {
      withCredentials: true,
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    })
      .then((response) => {
        dispatch(logout())
        toast.success("Logout Successfully!")
        router.push("/")
      })
      .catch((err) => {
        console.error(err)
    })
  }

  return (
    <div>
      <header className="flex h-20 w-full shrink-0 items-center px-4 bg-white text-[#171E2A] justify-between">
        {/* Left Section: Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Mountain className="h-6 w-6" />
          <span className="font-semibold">Event Manager</span>
        </Link>

        {/* Middle Section: Navigation Links */}
        <nav className="flex items-center gap-6 mx-auto">
          <Link href="/suggestion" className="text-sm font-medium hover:text-[#A6C5E5]">
            Suggestion
          </Link>
          <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative h-full flex items-center"
          >
            <Button variant="ghost" className="text-sm font-medium hover:bg-[#A6C5E5]">
              Explore
            </Button>
            <ExploreMegaMenu isVisible={isExploreMenuVisible} />
          </div>
          <Link href="/site-map" className="text-sm font-medium text-foreground hover:text-[#A6C5E5]">
            Site Map
          </Link>
          <Link href="/contact-us" className="text-sm font-medium hover:text-[#A6C5E5]">
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSearchBar}
            className="hover:bg-[#A6C5E5] transition-all duration-300 ease-in-out"
            aria-label="Toggle search bar"
          >
            <Search className="h-5 w-5" />
          </Button>
          {showSearchBar && (
            <Input
              type="search"
              placeholder="Search events..."
              className="w-48 bg-input text-foreground border-none outline-none transition-all duration-300 ease-in-out"
            />
          )}
          {
            isAuthenticated && role === "customer" ?
              <DropdownMenu>
                <DropdownMenuTrigger className="bg-[#fff]" asChild>
                  <Button variant="ghost" className="flex items-center space-x-1 text-[#0d5298] hover:bg-white/10 p-2">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">{user?.full_name?.split(" ")[0] || "User"}</span>
                    <ChevronDown className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="z-[9999] w-56 bg-white p-3 shadow-lg border rounded-md">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator/>
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#A6C5E5]"
                    onClick={() => router.push("/profile")}
                  >
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#A6C5E5]"
                    onClick={() => router.push("/profile/my-bookings")}
                  >
                    <BookMarkedIcon className="mr-2 h-4 w-4" />
                    <span>My Bookings</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#A6C5E5]"
                    onClick={() => router.push("/profile/settings")}
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#8C0303]"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              :
              role === "location_admin" ?
              <DropdownMenu>
                <DropdownMenuTrigger className="bg-[#fff]" asChild>
                  <Button variant="ghost" className="flex items-center space-x-1 text-[#0d5298] hover:bg-white/10 p-2">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">{user?.full_name?.split(" ")[0] || "User"}</span>
                    <ChevronDown className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="z-[9999] w-56 bg-white p-3 shadow-lg border rounded-md">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator/>
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#A6C5E5]"
                    onClick={() => router.push("/managing/location-admin/venue")}
                  >
                    <MapPinnedIcon className="mr-2 h-4 w-4" />
                    <span>My Venue</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#A6C5E5]"
                    onClick={() => router.push("/managing/location-admin/bookings")}
                  >
                    <BookMarkedIcon className="mr-2 h-4 w-4" />
                    <span>Bookings</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#A6C5E5]"
                    onClick={() => router.push("/managing/location-admin/complaints")}
                  >
                    <FileCheck className="mr-2 h-4 w-4" />
                    <span>Complaints</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#A6C5E5]"
                    onClick={() => router.push("/managing/location-admin/revenues")}
                  >
                    <Coins className="mr-2 h-4 w-4" />
                    <span>Revenues</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#8C0303]"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              :
              role === "website_admin" ? 
              <DropdownMenu>
                <DropdownMenuTrigger className="bg-[#fff]" asChild>
                  <Button variant="ghost" className="flex items-center space-x-1 text-[#0d5298] hover:bg-white/10 p-2">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">{user?.full_name?.split(" ")[0] || "User"}</span>
                    <ChevronDown className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="z-[9999] w-56 bg-white p-3 shadow-lg border rounded-md">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator/>
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#A6C5E5]"
                    onClick={() => router.push("/managing/website-admin/venues")}
                  >
                    <ChartLineIcon className="mr-2 h-4 w-4"/>
                    <span>Dashboard</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#A6C5E5]"
                    onClick={() => router.push("managing/admin-settings")}
                  >
                    <Settings className="mr-2 h-4 w-4"/>
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="flex items-center py-3 outline-none cursor-pointer hover:text-[#8C0303]"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              :
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-[#A6C5E5] hover:bg-[#0d5298] hover:text-[#F6F4EF] transition-all duration-300 ease-in-out">
                    Login/Sign Up
                  </Button>
                </DialogTrigger>
                <AuthDialog />
              </Dialog>
          }
        </div>
      </header>
    </div>

  )
}
