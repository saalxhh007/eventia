"use client"

import type React from "react"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Building2, User, Lock, ChevronRight, ChevronLeft, Check, ImageIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import Navbar from "@/components/navbar"
import axios from "axios"
import { toast } from "sonner"

const venueRegistrationSchema = z
  .object({
    // Venue Information
    venueName: z.string().min(2, "Venue name must be at least 2 characters").max(100, "Venue name too long"),
    category: z.enum(["wedding", "party", "conference", "exhibition", "sports events"], {
      required_error: "Please select a venue category",
    }),
    address: z.string().min(10, "Please provide a complete address"),
    state: z.string().min(2, "State is required"),
    district: z.string().min(2, "District is required"),
    municipality: z.string().min(2, "Municipality is required"),
    capacity: z.number().min(10, "Minimum capacity is 10 people").max(10000, "Maximum capacity is 10,000 people"),
    price: z.number().min(100, "Minimum price is $100").max(100000, "Maximum price is $100,000"),
    description: z.string().min(20, "Please provide a detailed description (minimum 20 characters)"),

    // Location Admin Information
    fullName: z.string().min(2, "Full name must be at least 2 characters").max(50, "Full name too long"),
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().regex(/^\+?[\d\s\-()]{10,}$/, "Please enter a valid phone number"),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain uppercase, lowercase, and number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })

type VenueRegistrationForm = z.infer<typeof venueRegistrationSchema>

const steps = [
  {
    id: 1,
    title: "Venue Details",
    description: "Tell us about your venue",
    icon: Building2,
    fields: [
      "venueName",
      "category",
      "address",
      "state",
      "district",
      "municipality",
      "capacity",
      "price",
      "description",
    ],
  },
  {
    id: 2,
    title: "Admin Information",
    description: "Your account details",
    icon: User,
    fields: ["fullName", "email", "phone", "dateOfBirth"],
  },
  {
    id: 3,
    title: "Security Setup",
    description: "Create your password",
    icon: Lock,
    fields: ["password", "confirmPassword"],
  },
]

export default function RegisterVenuePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const router = useRouter()

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API

  const form = useForm<VenueRegistrationForm>({
    resolver: zodResolver(venueRegistrationSchema),
    mode: "onChange",
    defaultValues: {
      venueName: "",
      address: "",
      state: "",
      district: "",
      municipality: "",
      capacity: 50,
      price: 500,
      description: "",
      fullName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      password: "",
      confirmPassword: "",
    },
  })

  const validateCurrentStep = async () => {
    const currentStepFields = steps.find((step) => step.id === currentStep)?.fields || []
    const result = await form.trigger(currentStepFields as any)
    return result
  }

  const handleNextStep = async () => {
    const isValid = await validateCurrentStep()
    if (isValid && currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const onSubmit = async (data: VenueRegistrationForm) => {
    setIsSubmitting(true)
    const formData = new FormData()

    formData.append("Data", JSON.stringify({
      name: data.venueName,
      category: data.category,
      address: data.address,
      state: data.state,
      district: data.district,
      municipality: data.municipality,
      capacity: data.capacity,
      price: data.price,
      description: data.description,
    }))

    formData.append("AdminData", JSON.stringify({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      dateOfBirth: data.dateOfBirth,
      password: data.password,
    }))

    if (avatarFile) {
      formData.append("avatar", avatarFile)
    }

    axios.post(`${apiUrl}/api/v1/venues`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    })
      .then(() => {
        toast.success("Thanks For Participating, Venue Request Is Successully Made You'll Get A Response")
        new Promise((resolve) => setTimeout(resolve, 2000))
        router.push("/")
      })
      .catch((err) => {
        console.error("Registration failed:", err)
      })
      .finally(() => {
        setIsSubmitting(false)
      })
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      setAvatarFile(file)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Navbar/>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => {
                const Icon = step.icon
                const isActive = currentStep === step.id
                const isCompleted = currentStep > step.id

                return (
                  <div key={step.id} className="flex items-center">
                    <div
                      className={cn(
                        "flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300",
                        isActive && "border-primary bg-primary text-primary-foreground shadow-lg",
                        isCompleted && "border-green-500 bg-green-500 text-white",
                        !isActive && !isCompleted && "border-muted-foreground/30 bg-background text-muted-foreground",
                      )}
                    >
                      {isCompleted ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                    </div>
                    <div className="ml-3 hidden sm:block">
                      <p
                        className={cn(
                          "text-sm font-medium transition-colors",
                          isActive && "text-primary",
                          isCompleted && "text-green-600",
                          !isActive && !isCompleted && "text-muted-foreground",
                        )}
                      >
                        {step.title}
                      </p>
                      <p className="text-xs text-muted-foreground">{step.description}</p>
                    </div>
                    {index < steps.length - 1 && (
                      <ChevronRight className="h-4 w-4 text-muted-foreground mx-4 hidden sm:block" />
                    )}
                  </div>
                )
              })}
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(currentStep / steps.length) * 100}%` }}
              />
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {currentStep === 1 && (
                <Card className="shadow-lg border-0 bg-card/50 backdrop-blur-sm">
                  <CardHeader className="text-center pb-8">
                    <CardTitle className="flex items-center justify-center gap-3 text-2xl">
                      <Building2 className="h-6 w-6 text-primary" />
                      Venue Information
                    </CardTitle>
                    <CardDescription className="text-base">
                      Tell us about your venue and what makes it special
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="venueName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Venue Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter venue name" className="h-12 text-base" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Venue Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 text-base">
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="wedding">Wedding</SelectItem>
                                <SelectItem value="party">Party</SelectItem>
                                <SelectItem value="conference">Conference</SelectItem>
                                <SelectItem value="exhibition">Exhibition</SelectItem>
                                <SelectItem value="sports events">Sports Events</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-medium">Full Address</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter complete venue address including street, landmarks, etc."
                              rows={3}
                              className="text-base resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid md:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">State</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter state" className="h-12 text-base" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="district"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">District</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter district" className="h-12 text-base" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="municipality"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Municipality</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter municipality" className="h-12 text-base" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="capacity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Maximum Capacity</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter max capacity"
                                className="h-12 text-base"
                                {...field}
                                onChange={(e) => field.onChange(Number.parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormDescription>Maximum number of people your venue can accommodate</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="price"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Base Price (D.A)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter base price"
                                className="h-12 text-base"
                                step={1000}
                                {...field}
                                onChange={(e) => field.onChange(Number.parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormDescription>Starting price for venue rental</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-medium">Venue Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe your venue, amenities, unique features, and what makes it special..."
                              rows={4}
                              className="text-base resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>Provide detailed information to attract potential clients</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              )}

              {currentStep === 2 && (
                <Card className="shadow-lg border-0 bg-card/50 backdrop-blur-sm">
                  <CardHeader className="text-center pb-8">
                    <CardTitle className="flex items-center justify-center gap-3 text-2xl">
                      <User className="h-6 w-6 text-primary" />
                      Admin Account Information
                    </CardTitle>
                    <CardDescription className="text-base">
                      Create your admin account to manage the venue
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-medium">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your full name" className="h-12 text-base" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Email Address</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="Enter your email"
                                className="h-12 text-base"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>This will be your login email</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your phone number" className="h-12 text-base" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="dateOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-medium">Date of Birth</FormLabel>
                          <FormControl>
                            <Input type="date" className="h-12 text-base" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-3">
                      <Label htmlFor="avatar" className="text-base font-medium">
                        Profile Picture (Optional)
                      </Label>
                      <div className="flex items-center gap-4">
                        <Input
                          id="avatar"
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarChange}
                          className="flex-1 h-12 text-base"
                        />
                        {avatarFile && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted px-3 py-2 rounded-md">
                            <ImageIcon className="h-4 w-4" />
                            <span>{avatarFile.name}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {currentStep === 3 && (
                <Card className="shadow-lg border-0 bg-card/50 backdrop-blur-sm">
                  <CardHeader className="text-center pb-8">
                    <CardTitle className="flex items-center justify-center gap-3 text-2xl">
                      <Lock className="h-6 w-6 text-primary" />
                      Security Setup
                    </CardTitle>
                    <CardDescription className="text-base">Create a secure password for your account</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Password</FormLabel>
                            <FormControl>
                              <Input
                                type="password"
                                placeholder="Create a strong password"
                                className="h-12 text-base"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>Must contain uppercase, lowercase, and number</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-medium">Confirm Password</FormLabel>
                            <FormControl>
                              <Input
                                type="password"
                                placeholder="Confirm your password"
                                className="h-12 text-base"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="bg-muted/50 p-6 rounded-lg">
                      <h4 className="font-medium text-foreground mb-3">Password Requirements:</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          At least 8 characters long
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Contains uppercase letter (A-Z)
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Contains lowercase letter (a-z)
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Contains at least one number (0-9)
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card className="shadow-lg border-0 bg-card/50 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {currentStep > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handlePrevStep}
                        className="flex items-center gap-2 h-12 text-base bg-transparent"
                        disabled={isSubmitting}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Previous
                      </Button>
                    )}

                    <div className="flex-1" />

                    {currentStep < steps.length ? (
                      <Button
                        type="button"
                        onClick={handleNextStep}
                        className="flex items-center gap-2 h-12 text-base px-8"
                        disabled={isSubmitting}
                      >
                        Continue
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button type="submit" className="h-12 text-base px-8" disabled={isSubmitting}>
                        {isSubmitting ? "Registering Venue..." : "Register Venue"}
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-border/50">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => router.push("/")}
                      disabled={isSubmitting}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Cancel Registration
                    </Button>
                  </div>

                  <p className="text-sm text-muted-foreground mt-4 text-center leading-relaxed">
                    By registering, you agree to our terms of service and privacy policy. Your venue will be reviewed
                    before going live on the platform.
                  </p>
                </CardContent>
              </Card>
            </form>
          </Form>
        </div>
      </div>
    </div>
  )
}
