"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { User, Mail, MapPin, Calendar, Camera, Save } from "lucide-react"
import { useSelector } from "react-redux"
import { RootState } from "@/store"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import axios from "axios"
import { ChangePassword } from "@/components/change-password"
import { UpdateEmail } from "@/components/update-email"
import { NotificationSettings } from "@/components/notification-settings"
import { PrivacySettings } from "@/components/privacy-settings"
import Navbar from "@/components/navbar"

export default function ProfilePage() {
  const role = useSelector((state: RootState) => state.auth.role)
  const [loading, setLoading] = useState(false)
  const [profile, setProfile] = useState<any>()
  const [profileData, setProfileData] = useState<any>()
  const [profilePic, setProfilePic] = useState<File | null>(null)
  const [activeComponent, setActiveComponent] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)

  const handleSavingsInformation = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await axios.patch(`${apiUrl}/api/v1/profile`, {
        Data: { profileData }
      }, {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      })
    } catch (error) {
      toast.error("Failed To Update Profile")
      console.error("Error Updating Profile:", error)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setProfileData((prev: any) => ({ ...prev, [field]: value }))
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setProfilePic(file)

      const formData = new FormData()
      formData.append("avatar", file)

      try {
        setLoading(true)
        const response = await axios.patch(
          `${apiUrl}/api/v1/profile/update-my-avatar`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "multipart/form-data",
            },
          }
        )

        toast.success("Profile picture updated successfully!")
        setProfile((prev: any) => ({ ...prev, avatar: response.data.avatar }))
      } catch (error: any) {
        toast.error(error?.response?.data?.error || "Failed to update avatar")
        console.error("Upload error:", error)
      } finally {
        setLoading(false)
      }
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/v1/profile`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
        setProfile(response.data)
    } catch (error) {
      toast.error(`${error}`)
      console.error("Error fetching Profile:", error)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])
  return (
    <div className="">
      <Navbar />
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your personal information and preferences</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Picture & Basic Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Profile Picture</CardTitle>
                <CardDescription>Update your profile picture and basic information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center space-y-4">
                  <Avatar className="w-32 h-32">
                    <AvatarImage src={`${apiUrl}${profile?.avatar}` || "/placeholder.svg"} />
                    <AvatarFallback className="text-2xl">
                      {profile?.full_name
                        ?.split(" ")
                        .map((n: any) => n[0])
                        .join("") || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Button size="sm" onClick={handleButtonClick} disabled={loading}>
                    <Camera className="mr-2 h-4 w-4" />
                    {loading ? "Uploading..." : "Select Avatar"}
                  </Button>
                </div>
                <div className="space-y-4">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">{profile?.full_name}</h3>
                    <p className="text-muted-foreground">{profile?.email}</p>
                    <Badge className="mt-2 capitalize">{role?.replace("_", " ")}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your personal details and contact information</CardDescription>
              </CardHeader>
                  <CardContent className="space-y-6">
                    <form onSubmit={handleSavingsInformation} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="first_name">First Name</Label>
                          <Input 
                            id="first_name" 
                            name="first_name"
                            defaultValue={profile?.full_name?.split(" ")[0] || ""}
                            // value={profileData.first_name}
                            onChange={(e) => handleInputChange("first_name", e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="last_name">Last Name</Label>
                      <Input
                            id="last_name"
                            name="last_name"
                            defaultValue={profile?.full_name?.split(" ")[1] || ""} 
                            // value={profileData.last_name}
                            onChange={(e) => handleInputChange("last_name", e.target.value)}
                            />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input 
                            id="email"
                            type="email"
                            name="email"
                            defaultValue={profile?.email || ""}
                            // value={profileData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input 
                            id="phone"
                            type="tel" 
                            name="phone"
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            // value={profile?.phone}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="date_of_birth">Date of Birth</Label>
                        <Input
                            id="date_of_birth"
                            type="date"
                            name="date_of_birth"
                            defaultValue={profile?.date_of_birth}
                            // value={profileData.date_of_birth}
                            onChange={(e) => handleInputChange("date_of_birth", e.target.value)}
                        />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                      <Textarea
                            id="address"
                            placeholder="Enter your full address"
                            name="address"
                            defaultValue={profile?.address}
                            // value={profile?.address ? profile?.address : profileData.address}
                            onChange={(e) => handleInputChange("address", e.target.value)}
                      />
                      </div>

                      <div className="flex gap-4">
                        <Button>
                          <Save className="mr-2 h-4 w-4" />
                          {
                            loading ? `Saving Changes ...` : `Save Changes`
                          }
                        </Button>
                        <Button variant="outline">Cancel</Button>
                      </div>
                    </form>
                  </CardContent>
            </Card>
          </div>
        </div>

        {/* Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Account Settings</CardTitle>
            <CardDescription>Manage your account security and preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium">Security</h4>
                <div className="space-y-2">
                  <Button
                    variant="outline" className="w-full justify-start bg-transparent"
                    onClick={() => setActiveComponent(activeComponent === "changePassword" ? null : "changePassword")}
                  >
                    <User className="mr-2 h-4 w-4" />
                    Change Password
                  </Button>
                  <Button
                    variant="outline" className="w-full justify-start bg-transparent"
                    onClick={() => setActiveComponent(activeComponent === "updateEmail" ? null : "updateEmail")}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Update Email
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Preferences</h4>
                <div className="space-y-2">
                  <Button
                    variant="outline" className="w-full justify-start bg-transparent"
                    onClick={() => setActiveComponent(activeComponent === "NotificationSettings" ? null : "NotificationSettings")}
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    Notification Settings
                  </Button>
                  <Button
                    variant="outline" className="w-full justify-start bg-transparent"
                    onClick={() => setActiveComponent(activeComponent === "PrivacySettings" ? null : "PrivacySettings")}

                  >
                    <MapPin className="mr-2 h-4 w-4" />
                    Privacy Settings
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {activeComponent === "changePassword" && <ChangePassword onClose={() => setActiveComponent(null)} fetchProfile={fetchProfile}/>}

        {activeComponent === "updateEmail" && <UpdateEmail currentEmail={profile?.email} onClose={() => setActiveComponent(null)} />}

        {activeComponent === "NotificationSettings" && <NotificationSettings onClose={() => setActiveComponent(null)} />}

        {activeComponent === "PrivacySettings" && <PrivacySettings onClose={() => setActiveComponent(null)} />}
      </div>
    </div>
  )
}
