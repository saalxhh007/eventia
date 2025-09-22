"use client"

import type { RootState } from "@/store"
import axios from "axios"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { toast } from "sonner"
import { Card, CardContent } from "../ui/card"
import { Filter, MoreHorizontal, Search, User, Edit, MessageSquare, Shield, Trash2 } from "lucide-react"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Avatar, AvatarImage } from "@radix-ui/react-avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { EditCustomerDialog } from "./edit-customer-dialog"
import { CustomerProfileDialog } from "./customer-profile-dialog"
import { ViewComplaintsDialog } from "./view-complaints-dialog"
import { Badge } from "../ui/badge"
import { AddCustomerForm } from "./add-customer-form"

interface Customer {
  id: number
  full_name: string
  email: string
  phone: string
  dateOfBirth: string
  address: string
  state: string
  district: string
  municipality: string
  preferences: string[]
  avatar: string
  created_at: string
  bookings: number
  status: "pending" | "active" | "banned"
}

export function CustomersList() {
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)
  // Use State Vars
  const [searchQuery, setSearchQuery] = useState("")
  const [customers, setCustomers] = useState<Customer[]>([])
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>()

  // Dialog states
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false)
  const [isComplaintsDialogOpen, setIsComplaintsDialogOpen] = useState(false)

  // Searched Students

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Get All The Customers
  const fetchCustomers = async () => {
    axios
      .get(`${apiUrl}/api/v1/users/get/customers`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((response) => {
        setCustomers(response.data)
      })
      .catch((err) => {
        toast.error("Error fetching customers")
        console.error("Error fetching customers:", err)
      })
  }

  // Remove A Customer
  const removeCustomer = async (id: number) => {
    const toastId = toast.loading("Blocking Customer ...")
    axios
      .delete(`${apiUrl}/api/v1/users/block-user/${id}`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((response) => {
        toast.success("Customer removed successfully!", { id: toastId })
        fetchCustomers()
      })
      .catch((err) => {
        toast.error("Failed to remove Customer", { id: toastId })
        console.error("Error removing Customer:", err)
      })
  }

  const handleChangeStatusCustomer = (customer: Customer) => {
    let toSend
    customer.status === "active" || customer.status === "pending"
      ? toSend = `banned`
      : toSend = `active`
    const toastId = toast.loading(`${toSend} Customer ...`)
    axios
      .post(`${apiUrl}/api/v1/users/${toSend}-user/${customer.id}`, {}, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then(() => {
        toast.success(`Customer ${toSend} successfully!`, { id: toastId })
        fetchCustomers()
      })
      .catch((err) => {
        toast.error(`Failed to ${toSend} Customer`, { id: toastId })
        console.error(`Error ${toSend} Customer:`, err)
      })
  }
  const handleEditDetails = (customer: Customer) => {
    setSelectedCustomer(customer)
    setIsEditDialogOpen(true)
  }

  const handleViewProfile = (customer: Customer) => {
    setSelectedCustomer(customer)
    setIsProfileDialogOpen(true)
  }
  const handleViewComplaints = (customer: Customer) => {
    setSelectedCustomer(customer)
    setIsComplaintsDialogOpen(true)
  }

  useEffect(() => {
    fetchCustomers()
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
                  placeholder="Search customer..."
                  className="w-full pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <AddCustomerForm  onCustomerAdded={fetchCustomers} />
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead></TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Availability</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage
                              src={`${apiUrl}/storage/${customer.avatar}` || "/placeholer.svg"}
                              alt={customer.full_name}
                            />
                          </Avatar>
                          <span className="font-medium">{customer.full_name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{customer.full_name}</TableCell>
                      <TableCell>{customer.email}</TableCell>
                      <TableCell>{customer.phone}</TableCell>
                      <TableCell>{customer.address}</TableCell>
                      <TableCell>
                        <span className="bg-green-50 text-green-700 px-2 py-1 rounded">
                          <Badge variant={customer.status === "active" ? "default" : "secondary"}>
                            {customer.status}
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
                              onClick={() => handleViewProfile(customer)}
                              className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors"
                            >
                              <User className="h-4 w-4" />
                              View Customer
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleEditDetails(customer)}
                              className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors"
                            >
                              <Edit className="h-4 w-4" />
                              Edit details
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onClick={() => handleViewComplaints(customer)}
                              className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors"
                            >
                              <MessageSquare className="h-4 w-4" />
                              View Complaints
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleChangeStatusCustomer(customer)}
                              className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors"
                            >
                              <Shield className="h-4 w-4" />
                              {
                                customer.status === "active" ?
                                  `Block Customer` :
                                  `Activate Customer`
                              }
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive hover:bg-destructive/10 hover:text-destructive flex items-center gap-2 cursor-pointer transition-colors"
                              onClick={() => removeCustomer(customer.id)}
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

      {selectedCustomer && (
        <>
          <EditCustomerDialog
            isOpen={isEditDialogOpen}
            onClose={() => setIsEditDialogOpen(false)}
            customer={selectedCustomer}
            onUpdate={fetchCustomers}
          />

          <CustomerProfileDialog
            isOpen={isProfileDialogOpen}
            onClose={() => setIsProfileDialogOpen(false)}
            mentor={selectedCustomer}
          />

          <ViewComplaintsDialog
            isOpen={isComplaintsDialogOpen}
            onClose={() => setIsComplaintsDialogOpen(false)}
            customer={selectedCustomer}
          />
        </>
      )}
    </>
  )
}
