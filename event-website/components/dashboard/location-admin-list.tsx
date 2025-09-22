"use client"

import { RootState } from "@/store"
import axios from "axios"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { toast } from "sonner"
import { Card, CardContent } from "../ui/card"
import { Edit, Filter, MoreHorizontal, Search, Trash2, User } from "lucide-react"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Avatar, AvatarImage } from "@radix-ui/react-avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"
import { Badge } from "../ui/badge"
import { EditCustomerDialog } from "./edit-customer-dialog"
import { AdminProfileDialog } from "./admin-profile-dialog"
import { EditAdminDialog } from "./edit-admin-dialog"
import { AddAdminForm } from "./add-admin-form"

interface LocationAdmin {
    id: number
    full_name: string
    email: string
    phone: string
    dateOfBirth: string
    avatar: string
    created_at: string
    venues: Venue
}

interface Venue {
    name: string
    address: string
    status: string
}

export function LocationAdminList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [locationAdmins, setLocationAdmins] = useState<LocationAdmin[]>([])
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

  const [selectedAdmin, setSelectedAdmin] = useState<LocationAdmin>()
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  // Searched Admin
  const filteredAdmins = locationAdmins.filter(
    (admin) =>
      admin.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      admin.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      admin.venues?.name.toLowerCase().includes(searchQuery.toLowerCase())
  )
  // Get All The Admin
  const fetchAdmins = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/v1/users/get/venue-admins`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
        setLocationAdmins(response.data)
    } catch (error) {
      toast.error(`${error}`)
      console.error("Error fetching Admins:", error)
    }
  }

  // Remove A Admin
  const removeAdmin = async (id: number) => {
    try {
      const toastId = toast.loading("Removing Admin ...")

      const response = await axios.delete(`${apiUrl}/api/v1/users/${id}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      if (response.data.success) {
        toast.success("Admin removed successfully!", { id: toastId })
        fetchAdmins()
      } else {
        toast.error("Failed to remove Admin", { id: toastId })
      }
    } catch (error) {
      toast.error("Failed to remove Admin")
      console.error("Error removing Admin:", error)
    }
  }

  const handleViewProfile = (admin: LocationAdmin) => {
    setSelectedAdmin(admin)
    setIsProfileDialogOpen(true)
  }

  const handleEditDetails = (admin: LocationAdmin) => {
    setSelectedAdmin(admin)
    setIsEditDialogOpen(true)
  }
  useEffect(() => {
    fetchAdmins()
  }, [])
  return (
    <>
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 w-full max-w-sm">
              <div className="relative w-full">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search mentors..."
                  className="w-full pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <AddAdminForm onAdminAdded={fetchAdmins} />
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead></TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Location Name</TableHead>
                  <TableHead>Location Availability</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAdmins.length > 0 ? (
                  filteredAdmins.map((admin) => (
                    <TableRow key={admin.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage
                              src={`${apiUrl}/storage/${admin.avatar}` || "/placeholer.svg"}
                              alt={admin.full_name}
                            />
                          </Avatar>
                          <span className="font-medium">{admin.full_name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{admin.full_name}</TableCell>
                      <TableCell>{admin.email}</TableCell>
                      <TableCell>{admin.phone}</TableCell>
                      <TableCell>{admin.venues.name}</TableCell>
                      <TableCell>
                        <span className="bg-green-50 text-green-700 px-2 py-1 rounded">
                          <Badge variant={admin.venues.status === "active" ? "default" : "secondary"}>
                            {admin.venues.status}
                      </Badge>
                        </span>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted/50 transition-colors">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">
                              Actions
                            </DropdownMenuLabel>
                            <DropdownMenuItem
                              onClick={() => handleViewProfile(admin)}
                              className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors"
                            >
                              <User className="h-4 w-4" />
                              View Admin
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleEditDetails(admin)}
                              className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors"
                            >
                              <Edit className="h-4 w-4" />
                              Edit details
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive hover:bg-destructive/10 hover:text-destructive flex items-center gap-2 cursor-pointer transition-colors"
                              onClick={() => removeAdmin(admin.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                              Remove Customer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No mentors found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {selectedAdmin && (
        <>
          <EditAdminDialog
            isOpen={isEditDialogOpen}
            onClose={() => setIsEditDialogOpen(false)}
            admin={selectedAdmin}
            onUpdate={fetchAdmins}
          />

          <AdminProfileDialog
            isOpen={isProfileDialogOpen}
            onClose={() => setIsProfileDialogOpen(false)}
            admin={selectedAdmin}
          />
        </>
      )}
    </>
  )
}