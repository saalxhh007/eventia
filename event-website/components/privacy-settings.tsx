"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Eye, Users, CheckCircle } from "lucide-react"

interface PrivacySettings {
  profileVisibility: boolean
  showBookingHistory: boolean
  allowReviews: boolean
  shareDataWithPartners: boolean
  marketingEmails: boolean
  analyticsTracking: boolean
}

export function PrivacySettings(onClose: any) {
  const [settings, setSettings] = useState<PrivacySettings>({
    profileVisibility: true,
    showBookingHistory: false,
    allowReviews: true,
    shareDataWithPartners: false,
    marketingEmails: true,
    analyticsTracking: true,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const updateSetting = (key: keyof PrivacySettings, value: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const saveSettings = async () => {
    setIsLoading(true)
    setSuccess(false)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error) {
      console.error("Failed to update privacy settings:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <CardTitle className="text-xl">Privacy Settings</CardTitle>
        </div>
        <CardDescription>Control how your information is shared and displayed</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {success && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">Privacy settings updated successfully!</AlertDescription>
          </Alert>
        )}

        {/* Profile Visibility */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-medium">Profile Visibility</h3>
          </div>

          <div className="space-y-3 pl-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="profile-visibility">Public Profile</Label>
                <p className="text-sm text-muted-foreground">Allow others to view your profile information</p>
              </div>
              <Switch
                id="profile-visibility"
                checked={settings.profileVisibility}
                onCheckedChange={(checked) => updateSetting("profileVisibility", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="booking-history">Show Booking History</Label>
                <p className="text-sm text-muted-foreground">Display your past bookings on your profile</p>
              </div>
              <Switch
                id="booking-history"
                checked={settings.showBookingHistory}
                onCheckedChange={(checked) => updateSetting("showBookingHistory", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="allow-reviews">Allow Reviews</Label>
                <p className="text-sm text-muted-foreground">Let venue owners respond to your reviews</p>
              </div>
              <Switch
                id="allow-reviews"
                checked={settings.allowReviews}
                onCheckedChange={(checked) => updateSetting("allowReviews", checked)}
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Data Sharing */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-medium">Data Sharing</h3>
          </div>

          <div className="space-y-3 pl-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="share-partners">Share with Partners</Label>
                <p className="text-sm text-muted-foreground">Allow sharing anonymized data with trusted partners</p>
              </div>
              <Switch
                id="share-partners"
                checked={settings.shareDataWithPartners}
                onCheckedChange={(checked) => updateSetting("shareDataWithPartners", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="marketing-emails">Marketing Communications</Label>
                <p className="text-sm text-muted-foreground">Receive promotional emails and special offers</p>
              </div>
              <Switch
                id="marketing-emails"
                checked={settings.marketingEmails}
                onCheckedChange={(checked) => updateSetting("marketingEmails", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="analytics">Analytics Tracking</Label>
                <p className="text-sm text-muted-foreground">Help improve our service with usage analytics</p>
              </div>
              <Switch
                id="analytics"
                checked={settings.analyticsTracking}
                onCheckedChange={(checked) => updateSetting("analyticsTracking", checked)}
              />
            </div>
          </div>
        </div>

        <div className="pt-4">
          <Button onClick={saveSettings} disabled={isLoading} className="w-full">
            {isLoading ? "Saving Settings..." : "Save Privacy Settings"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}