"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"
import axios from "axios"
import { useSelector } from "react-redux"
import { RootState } from "@/store"
import { toast } from "sonner"

export function AddCustomerForm({ onCustomerAdded }: { onCustomerAdded: () => void }) {
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)
  const [open, setOpen] = useState(false)
  const [customerData, setCustomerData] = useState({
    name: "",
    expertise: "",
    company: "",
    email: "",
    bio: "",
    image: null,
  })

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API

  const handleChange = (e: any) => {
    const { name, value, files } = e.target;
    setCustomerData((prevData) => ({
      ...prevData,
      [name]: name === 'image' ? files[0] : value,
    }));
  };

  const createCustomer = async () => {
    const toastId = toast.loading("Adding Customer ...");
    axios.post(`${apiUrl}/api/v1/users/add/customer`, customerData, {
      withCredentials: true,
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
      })
      .then(response => {
            toast.success("Customer created successfully");
            toast.dismiss(toastId)
            setOpen(false)
            onCustomerAdded()
        })
        .catch(err => {
          toast.error("Error creating Customer")
          toast.dismiss(toastId);
          console.error(err);
        })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add A Customer
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a Customer</DialogTitle>
          <DialogDescription>
            Fill The Informations To Add A New Customer.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Date
            </Label>
            <Input id="name" name="date" placeholder="Complet Name" value={customerData.name} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="expertise" className="text-right">
              Expertise
            </Label>
            <Select
              value={customerData.expertise} 
              onValueChange={(value) => setCustomerData(prev => ({ ...prev, expertise: value }))}>
              <SelectTrigger id="expertise" className="col-span-3">
                <SelectValue placeholder="Select An Expertise" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="product-strategy">Product Strategy</SelectItem>
                <SelectItem value="venture-capital">Venture Capital</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="software-engineering">Software Engineering</SelectItem>
                <SelectItem value="ux-ui-design">UX/UI Design</SelectItem>
                <SelectItem value="sales">Sales</SelectItem>
                <SelectItem value="legal">Legal</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="company" className="text-right">
              Company
            </Label>
            <Input id="company" name="company" placeholder="Company Name" onChange={handleChange} value={customerData.company} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input id="email" type="email" name="email" placeholder="email@example.com" onChange={handleChange} value={customerData.email} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="bio" className="text-right">
              Bio
            </Label>
            <Input id="bio" name="bio" placeholder="Short bio" onChange={handleChange} value={customerData.bio} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="image" className="text-right">
              Mentor Image
            </Label>
            <Input id="image" type="file" name="image" onChange={handleChange} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={() => createCustomer()}>
            Add
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}