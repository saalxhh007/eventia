"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Bell, Mail, MessageSquare, Calendar, CheckCircle } from "lucide-react"

interface NotificationSettings {
  emailNotifications: boolean
  pushNotifications: boolean
  smsNotifications: boolean
  bookingConfirmations: boolean
  bookingReminders: boolean
  bookingUpdates: boolean
  reviewNotifications: boolean
  complaintUpdates: boolean
  promotionalOffers: boolean
  systemUpdates: boolean
}

export function NotificationSettings(onClose: any) {
  const [settings, setSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    bookingConfirmations: true,
    bookingReminders: true,
    bookingUpdates: true,
    reviewNotifications: true,
    complaintUpdates: true,
    promotionalOffers: false,
    systemUpdates: true,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const updateSetting = (key: keyof NotificationSettings, value: boolean) => {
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
      console.error("Failed to update notification settings:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          <CardTitle className="text-xl">Notification Settings</CardTitle>
        </div>
        <CardDescription>Choose how you want to receive notifications and updates</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {success && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">Notification settings updated successfully!</AlertDescription>
          </Alert>
        )}

        {/* Communication Methods */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-medium">Communication Methods</h3>
          </div>

          <div className="space-y-3 pl-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-notifications">Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive notifications via email</p>
              </div>
              <Switch
                id="email-notifications"
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => updateSetting("emailNotifications", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="push-notifications">Push Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive browser push notifications</p>
              </div>
              <Switch
                id="push-notifications"
                checked={settings.pushNotifications}
                onCheckedChange={(checked) => updateSetting("pushNotifications", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="sms-notifications">SMS Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive important updates via text message</p>
              </div>
              <Switch
                id="sms-notifications"
                checked={settings.smsNotifications}
                onCheckedChange={(checked) => updateSetting("smsNotifications", checked)}
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Booking Notifications */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-medium">Booking Notifications</h3>
          </div>

          <div className="space-y-3 pl-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="booking-confirmations">Booking Confirmations</Label>
                <p className="text-sm text-muted-foreground">Get notified when bookings are confirmed or cancelled</p>
              </div>
              <Switch
                id="booking-confirmations"
                checked={settings.bookingConfirmations}
                onCheckedChange={(checked) => updateSetting("bookingConfirmations", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="booking-reminders">Booking Reminders</Label>
                <p className="text-sm text-muted-foreground">Receive reminders before your events</p>
              </div>
              <Switch
                id="booking-reminders"
                checked={settings.bookingReminders}
                onCheckedChange={(checked) => updateSetting("bookingReminders", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="booking-updates">Booking Updates</Label>
                <p className="text-sm text-muted-foreground">Get notified of changes to your bookings</p>
              </div>
              <Switch
                id="booking-updates"
                checked={settings.bookingUpdates}
                onCheckedChange={(checked) => updateSetting("bookingUpdates", checked)}
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Other Notifications */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-medium">Other Notifications</h3>
          </div>

          <div className="space-y-3 pl-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="review-notifications">Review Notifications</Label>
                <p className="text-sm text-muted-foreground">Get notified when venues respond to your reviews</p>
              </div>
              <Switch
                id="review-notifications"
                checked={settings.reviewNotifications}
                onCheckedChange={(checked) => updateSetting("reviewNotifications", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="complaint-updates">Complaint Updates</Label>
                <p className="text-sm text-muted-foreground">Receive updates on your complaint status</p>
              </div>
              <Switch
                id="complaint-updates"
                checked={settings.complaintUpdates}
                onCheckedChange={(checked) => updateSetting("complaintUpdates", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="promotional-offers">Promotional Offers</Label>
                <p className="text-sm text-muted-foreground">Receive special offers and discounts</p>
              </div>
              <Switch
                id="promotional-offers"
                checked={settings.promotionalOffers}
                onCheckedChange={(checked) => updateSetting("promotionalOffers", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="system-updates">System Updates</Label>
                <p className="text-sm text-muted-foreground">Important system maintenance and feature updates</p>
              </div>
              <Switch
                id="system-updates"
                checked={settings.systemUpdates}
                onCheckedChange={(checked) => updateSetting("systemUpdates", checked)}
              />
            </div>
          </div>
        </div>

        <div className="pt-4">
          <Button onClick={saveSettings} disabled={isLoading} className="w-full">
            {isLoading ? "Saving Settings..." : "Save Notification Settings"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}