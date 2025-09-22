"use client"

import { useState, useMemo, useEffect } from "react"
import { DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Chrome, Facebook, Loader2 } from "lucide-react"
import axios from "axios"
import { toast } from "sonner"
import { setAuth } from "@/store/slices/auth.slice"
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "@/store"
import { useRouter } from "next/navigation"

interface signupFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  address: string
  state: string
  district: string
  municipality: string
  password: string
  confirmPassword?: string
}

interface loginFormData {
  email: string
  password: string
}

interface PasswordValidation {
  minLength: boolean
  hasUppercase: boolean
  hasLowercase: boolean
  hasSpecialChar: boolean
}

const algerianDivisions : any = {
  Algiers: {
    districts: {
      "Sidi M'Hamed": ["Algiers Centre", "Sidi M'Hamed"],
      "Bab El Oued": ["Bab El Oued", "Casbah", "Oued Koriche"],
    },
  },
  Oran: {
    districts: {
      "Oran Centre": ["Oran", "Es Senia"],
      "Bir El Djir": ["Bir El Djir", "Hassi Bounif"],
    },
  },
  Constantine: {
    districts: {
      "Constantine Centre": ["Constantine", "El Khroub"],
      "Hamma Bouziane": ["Hamma Bouziane", "Didouche Mourad"],
    },
  },
  // Add more willayas, districts, and municipalities as needed
}

const eventPreferences = [
  "Weddings",
  "Parties",
  "Conferences",
  "Exhibitions",
  "Concerts",
  "Sports Events",
  "Cultural Events",
]

export function AuthDialog() {
  const dispatch = useDispatch()
  const router = useRouter()
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([])
  const [signupFormData, setSignupFormData] = useState<signupFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    address: "",
    state: "",
    district: "",
    municipality: "",
    password: ""
  })
  const [loginFormData, setLoginFormData] = useState<loginFormData>({
    email: "",
    password: ""
  })
  const [passwordValidation, setPasswordValidation] = useState<PasswordValidation>({
    minLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasSpecialChar: false,
  })

  const [isLoading, setIsLoading] = useState(false)
  
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API

  const validatePassword = (password: string): PasswordValidation => {
    return {
      minLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    }
  }
  
  const handleUserInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setLoginFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (name === "password") {
      setPasswordValidation(validatePassword(value))
    }
  }

  const handleUserInputChangeSignUp = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setSignupFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (name === "password") {
      setPasswordValidation(validatePassword(value))
    }
  }

  const isPasswordValid = Object.values(passwordValidation).every(Boolean)
  const passwordsMatch = loginFormData.password === signupFormData.confirmPassword && signupFormData.confirmPassword !== ""
  
  const districts = useMemo(() => {
    return signupFormData.state ? Object.keys(algerianDivisions[signupFormData.state]?.districts || {}) : []
  }, [signupFormData.state])

  const municipalities = useMemo(() => {
    return signupFormData.state && signupFormData.district
      ? algerianDivisions[signupFormData.state]?.districts[signupFormData.district] || []
      : []
  }, [signupFormData.state, signupFormData.district])

  const handlePreferenceToggle = (preference: string) => {
    setSelectedPreferences((prev) =>
      prev.includes(preference) ? prev.filter((p) => p !== preference) : [...prev, preference],
    )
  }

  const handleStateChange = (value: string) => {
    setSignupFormData((prev) => ({
      ...prev,
      state: value,
      district: "",
      municipality: "",
    }))
  }

  const handleDistrictChange = (value: string) => {
    setSignupFormData((prev) => ({
      ...prev,
      district: value,
      municipality: "",
    }))
  }
  
  const handleMunicipalityChange = (value: string) => {
    setSignupFormData((prev) => ({
      ...prev,
      municipality: value,
    }))
  }

  const handleSocialLogin = (provider: string) => {
    alert(`Redirecting to ${provider} login... (Full OAuth integration needed)`)
  }

  const handleSocialSignup = (provider: string) => {
    alert(`Redirecting to ${provider} signup. You will fill additional info on the next step.`)
  }

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()

    if (!isPasswordValid) {
      toast.error("Please ensure your password meets all requirements")
      return
    }

    if (signupFormData.password !== signupFormData.confirmPassword) {
      toast.error("Passwords Are Not Compatible")
      return
    }
    const dateOfBirth = new Date(signupFormData.dateOfBirth)
    if (isNaN(dateOfBirth.getTime())) {
      toast.error("Invalid date of birth")
      return
    }

    axios.post(`${apiUrl}/api/v1/auth/sign-up`, {
          full_name: `${signupFormData.firstName} ${signupFormData.lastName}`,
          email: signupFormData.email,
          phone: signupFormData.phone,
          date_of_birth: dateOfBirth,
          address: signupFormData.address,
          state: signupFormData.state,
          district: signupFormData.district,
          municipality: signupFormData.municipality,
          preferences: selectedPreferences,
          password: signupFormData.confirmPassword
      }).then((response) => {
        toast.success("Account Created Succeffully , Verify Your Email !")
      })
        .catch((err) => {
          console.error(err);
          toast.error(err.response?.data?.message || "Something went wrong")
        })
        .finally(() => {
          setIsLoading(false)
          setSignupFormData({
            firstName: "",
            lastName: "",
            dateOfBirth: "",
            email: "",
            phone: "",
            address: "",
            state: "",
            district: "",
            municipality: "",
            password: ""
          })
        })
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isPasswordValid) {
      toast.error("Please ensure your password meets all requirements")
      return
    }

    setIsLoading(true)
    axios.post(`${apiUrl}/api/v1/auth/login`, {
        Data: {
          email: loginFormData.email.toLocaleLowerCase(),
          password: loginFormData.password
        },
      }, {
        withCredentials: true
      }).then((response) => {
        const { accessToken, role, user, expires_in, expires_at } = response.data
        dispatch(setAuth({
          accessToken: accessToken,
          role,
          user,
          expires_in,
          expires_at
        }))
      })
        .catch((err) => {
          console.error(err);
          toast.error(err.response?.data?.message || "Something went wrong")
        })
        .finally(() => {
          setIsLoading(false)
          setLoginFormData({
            email: loginFormData.email.toLocaleLowerCase(),
            password: "",
          })
        })
      // setShowWhatsAppModal(true)
  }

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated])

  return (
    <DialogContent className="sm:max-w-[425px] md:max-w-[600px] max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="text-[#171E2A]">Access Your Account</DialogTitle>
        <DialogDescription className="text-[#171E2A]">Login or create a new account to manage your events.</DialogDescription>
      </DialogHeader>
      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-[#C3B689]">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>

        <TabsContent value="login" className="py-4 grid gap-4">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="login-email">Email</Label>
              <Input
                id="login-email"
                name="email"
                type="email"
                value={loginFormData.email}
                disabled={isLoading}
                onChange={handleUserInputChange}
                placeholder="m@example.com"
                className="text-[#171e2a]"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="login-password">Password</Label>
              <Input
                id="login-password"
                name="password"
                value={loginFormData.password}
                disabled={isLoading}
                onChange={handleUserInputChange}
                type="password"
                required
                className="text-[#171e2a]"
              />
            </div>
            <Button
              disabled={isLoading}
              type="submit"
              className="w-full bg-[#A6C5E5] hover:bg-[#0d5298] hover:text-[#F6F4EF] transition-all duration-300 ease-in-out">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    "Login"
                  )}
            </Button>
          </form>

          <div className="relative flex justify-center text-xs uppercase">
            <span className="px-2 text-muted-foreground">Or continue with</span>
          </div>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full bg-[#A6C5E5] hover:bg-[#0d5298] hover:text-[#F6F4EF] transition-all duration-300 ease-in-out"
              onClick={() => handleSocialLogin("Google")}
            >
              <Chrome className="mr-2 h-4 w-4" /> Login with Google
            </Button>
            <Button
              variant="outline"
              className="w-full bg-[#A6C5E5] hover:bg-[#0d5298] hover:text-[#F6F4EF] transition-all duration-300 ease-in-out"
              onClick={() => handleSocialLogin("Facebook")}
            >
              <Facebook className="mr-2 h-4 w-4" /> Login with Facebook
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="signup" className="grid gap-4">
          <form className="space-y-4" onSubmit={handleSignup}>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="first-name">First Name</Label>
                <Input
                  id="first-name"
                  name="firstName"
                  value={signupFormData.firstName}
                  onChange={handleUserInputChangeSignUp}
                  disabled={isLoading}
                  placeholder="John"
                  required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="last-name">Last Name</Label>
                <Input
                  id="last-name"
                  name="lastName"
                  value={signupFormData.lastName}
                  disabled={isLoading}
                  onChange={handleUserInputChangeSignUp}
                  placeholder="Doe"
                  required />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input
                id="dob"
                name="dateOfBirth"
                value={signupFormData.dateOfBirth}
                disabled={isLoading}
                onChange={handleUserInputChangeSignUp}
                type="date"
                required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="signup-email">Email</Label>
              <Input
                id="signup-email"
                name="email"
                value={signupFormData.email}
                disabled={isLoading}
                onChange={handleUserInputChangeSignUp}
                type="email"
                placeholder="m@example.com"
                required
                className="focus:outline-none" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone-number">Phone Number</Label>
              <Input
                id="phone-number"
                name="phone"
                value={signupFormData.phone}
                disabled={isLoading}
                onChange={handleUserInputChangeSignUp}
                type="tel"
                placeholder="+213 555 123 456"
                required />
            </div>
            <div className="grid gap-2">
              <Label>Address</Label>
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="grid gap-2">
                  <Input
                    name="address"
                    value={signupFormData.address}
                    disabled={isLoading}
                    onChange={handleUserInputChangeSignUp}
                    placeholder="Street 123 N XX"
                    required />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center content-center">
                    <div className="">
                      <Select
                        name="state"
                        value={signupFormData.state}
                        disabled={isLoading}
                        onValueChange={handleStateChange}
                      >
                        <SelectTrigger className="w-3/4 bg-[#F6F4EF] text-[#171E2A]">
                          <SelectValue placeholder="Select State (Willaya)" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#F6F4EF] text-[#171E2A]">
                          {Object.keys(algerianDivisions).map((willaya) => (
                            <SelectItem key={willaya} value={willaya}>
                              {willaya}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="">
                      <Select
                        name="district"
                        disabled={isLoading || !signupFormData.state}
                        value={signupFormData.district}
                        onValueChange={handleDistrictChange}
                      >
                        <SelectTrigger className="w-3/4 bg-input text-foreground border-custom-dark-teal">
                          <SelectValue placeholder="Select District (Daira)" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover text-popover-foreground border-custom-dark-teal">
                          {districts.map((district) => (
                            <SelectItem key={district} value={district}>
                              {district}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="">
                      <Select
                        name="municipality"
                        value={signupFormData.municipality}
                        disabled={!signupFormData.district || isLoading}
                        onValueChange={handleMunicipalityChange}
                      >
                        <SelectTrigger className="w-3/4 bg-input text-foreground border-custom-dark-teal">
                          <SelectValue placeholder="Select Municipality (Commune)" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover text-popover-foreground border-custom-dark-teal">
                          {municipalities.map((municipality: string) => (
                            <SelectItem key={municipality} value={municipality}>
                              {municipality}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>              
            </div>
            <div className="grid gap-2">
              <Label>Your Preferences</Label>
              <div className="flex flex-wrap gap-2">
                {eventPreferences.map((pref) => (
                  <Button
                    key={pref}
                    type="button"
                    variant={selectedPreferences.includes(pref) ? "default" : "outline"}
                    onClick={() => handlePreferenceToggle(pref)}
                    className={`${
                      selectedPreferences.includes(pref)
                        ? "bg-[#A6C5E5] text-[#171E2A] hover:bg-[A6C5E5]"
                        : "bg-[#fff9e3] text-[#16508b] hover:bg-[A6C5E5]"
                    }`}
                  >
                    {pref}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="signup-password">Password</Label>
              <Input
                id="signup-password"
                name="password"
                value={signupFormData.password}
                disabled={isLoading}
                onChange={handleUserInputChangeSignUp}
                type="password"
                required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input
                id="confirm-password"
                name="confirmPassword"
                value={signupFormData.confirmPassword}
                disabled={isLoading}
                onChange={handleUserInputChangeSignUp}  type="password" required />
            </div>

            <Button 
              disabled={isLoading} type="submit" className="w-full bg-[#A6C5E5] hover:bg-[#0d5298] hover:text-[#F6F4EF] transition-all duration-300 ease-in-out">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                </>
              ) : (
                "Sign Up"
              )}
            </Button>
          </form>

          <div className="relative flex justify-center text-xs uppercase">
            <span className="px-2 text-muted-foreground">Or continue with</span>
          </div>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full bg-[#A6C5E5] hover:bg-[#0d5298] hover:text-[#F6F4EF] transition-all duration-300 ease-in-out"
              onClick={() => handleSocialSignup("Google")}
            >
              <Chrome className="mr-2 h-4 w-4" /> Sign Up with Google
            </Button>
            <Button
              variant="outline"
              className="w-full bg-[#A6C5E5] hover:bg-[#0d5298] hover:text-[#F6F4EF] transition-all duration-300 ease-in-out"
              onClick={() => handleSocialSignup("Facebook")}
            >
              <Facebook className="mr-2 h-4 w-4" /> Sign Up with Facebook
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </DialogContent>
  )
}
