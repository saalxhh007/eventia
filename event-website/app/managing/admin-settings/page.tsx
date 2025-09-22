"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Globe, DollarSign, Users, Mail, Shield, Database, Zap } from "lucide-react"

export default function AdminSettingsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Platform Settings</h1>
        <p className="text-muted-foreground mt-1">Manage platform-wide settings and configurations</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Platform Configuration
              </CardTitle>
              <CardDescription>Basic platform settings and information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="platform-name">Platform Name</Label>
                  <Input id="platform-name" defaultValue="Event Manager Pro" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="platform-url">Platform URL</Label>
                  <Input id="platform-url" defaultValue="https://eventmanager.com" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform-description">Platform Description</Label>
                <Textarea
                  id="platform-description"
                  defaultValue="The premier event management platform connecting customers with the perfect venues for their special occasions."
                  rows={3}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="support-email">Support Email</Label>
                  <Input id="support-email" type="email" defaultValue="support@eventmanager.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Admin Email</Label>
                  <Input id="admin-email" type="email" defaultValue="admin@eventmanager.com" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">Maintenance Mode</div>
                    <div className="text-sm text-muted-foreground">
                      Temporarily disable the platform for maintenance
                    </div>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">New User Registration</div>
                    <div className="text-sm text-muted-foreground">Allow new users to register accounts</div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">Auto-approve Venues</div>
                    <div className="text-sm text-muted-foreground">Automatically approve new venue registrations</div>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Payment Settings
              </CardTitle>
              <CardDescription>Configure payment processing and commission rates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="default-commission">Default Commission Rate (%)</Label>
                  <Input id="default-commission" type="number" defaultValue="10" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="premium-commission">Premium Commission Rate (%)</Label>
                  <Input id="premium-commission" type="number" defaultValue="12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-venue-commission">New Venue Rate (%)</Label>
                  <Input id="new-venue-commission" type="number" defaultValue="8" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="payment-processor">Payment Processor</Label>
                  <select className="w-full p-2 border border-border rounded-md">
                    <option>Stripe</option>
                    <option>PayPal</option>
                    <option>Square</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Default Currency</Label>
                  <select className="w-full p-2 border border-border rounded-md">
                    <option>USD</option>
                    <option>EUR</option>
                    <option>GBP</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">Automatic Payouts</div>
                    <div className="text-sm text-muted-foreground">Automatically process venue payouts</div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">Refund Processing</div>
                    <div className="text-sm text-muted-foreground">Allow automatic refund processing</div>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h4 className="font-medium mb-4">Payment Methods</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div>
                      <div className="font-medium">Credit/Debit Cards</div>
                      <div className="text-sm text-muted-foreground">Visa, Mastercard, American Express</div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div>
                      <div className="font-medium">PayPal</div>
                      <div className="text-sm text-muted-foreground">PayPal payments and PayPal Credit</div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div>
                      <div className="font-medium">Bank Transfer</div>
                      <div className="text-sm text-muted-foreground">Direct bank transfers</div>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                User Management
              </CardTitle>
              <CardDescription>Configure user roles, permissions, and registration settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">Email Verification Required</div>
                    <div className="text-sm text-muted-foreground">Require email verification for new accounts</div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">Manual Venue Admin Approval</div>
                    <div className="text-sm text-muted-foreground">Manually approve venue admin applications</div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">Customer Reviews Required</div>
                    <div className="text-sm text-muted-foreground">Require customers to leave reviews after events</div>
                  </div>
                  <Switch />
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h4 className="font-medium mb-4">User Limits</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="max-bookings">Max Bookings per Customer</Label>
                    <Input id="max-bookings" type="number" defaultValue="10" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max-venues">Max Venues per Admin</Label>
                    <Input id="max-venues" type="number" defaultValue="5" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                    <Input id="session-timeout" type="number" defaultValue="60" />
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h4 className="font-medium mb-4">Role Permissions</h4>
                <div className="space-y-3">
                  <div className="p-4 border border-border rounded-lg">
                    <div className="font-medium mb-2">Website Admin</div>
                    <div className="text-sm text-muted-foreground mb-3">Full platform access and management</div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Manage Users</Badge>
                      <Badge variant="outline">Manage Venues</Badge>
                      <Badge variant="outline">View Reports</Badge>
                      <Badge variant="outline">System Settings</Badge>
                    </div>
                  </div>
                  <div className="p-4 border border-border rounded-lg">
                    <div className="font-medium mb-2">Location Admin</div>
                    <div className="text-sm text-muted-foreground mb-3">Manage their own venues and bookings</div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Manage Venue</Badge>
                      <Badge variant="outline">View Bookings</Badge>
                      <Badge variant="outline">Handle Complaints</Badge>
                      <Badge variant="outline">Revenue Reports</Badge>
                    </div>
                  </div>
                  <div className="p-4 border border-border rounded-lg">
                    <div className="font-medium mb-2">Customer</div>
                    <div className="text-sm text-muted-foreground mb-3">Book venues and manage their events</div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Make Bookings</Badge>
                      <Badge variant="outline">Leave Reviews</Badge>
                      <Badge variant="outline">Submit Complaints</Badge>
                      <Badge variant="outline">View History</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>Configure system-wide notification preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">Email Notifications</div>
                    <div className="text-sm text-muted-foreground">Send email notifications to users</div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">SMS Notifications</div>
                    <div className="text-sm text-muted-foreground">Send SMS notifications for urgent updates</div>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-base font-medium">Admin Alerts</div>
                    <div className="text-sm text-muted-foreground">Receive alerts for important platform events</div>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h4 className="font-medium mb-4">Email Templates</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div>
                      <div className="font-medium">Welcome Email</div>
                      <div className="text-sm text-muted-foreground">Sent to new users upon registration</div>
                    </div>
                    <Button variant="outline" size="sm">
                      Edit Template
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div>
                      <div className="font-medium">Booking Confirmation</div>
                      <div className="text-sm text-muted-foreground">Sent when bookings are confirmed</div>
                    </div>
                    <Button variant="outline" size="sm">
                      Edit Template
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div>
                      <div className="font-medium">Payment Receipt</div>
                      <div className="text-sm text-muted-foreground">Sent after successful payments</div>
                    </div>
                    <Button variant="outline" size="sm">
                      Edit Template
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Third-party Integrations
              </CardTitle>
              <CardDescription>Manage external service integrations and API connections</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Database className="h-8 w-8 text-blue-600" />
                    <div>
                      <div className="font-medium">Stripe Payment Processing</div>
                      <div className="text-sm text-muted-foreground">Handle payments and subscriptions</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800">Connected</Badge>
                    <Button variant="outline" size="sm">
                      Configure
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Mail className="h-8 w-8 text-red-600" />
                    <div>
                      <div className="font-medium">SendGrid Email Service</div>
                      <div className="text-sm text-muted-foreground">Transactional and marketing emails</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800">Connected</Badge>
                    <Button variant="outline" size="sm">
                      Configure
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Shield className="h-8 w-8 text-purple-600" />
                    <div>
                      <div className="font-medium">Google Analytics</div>
                      <div className="text-sm text-muted-foreground">Website analytics and tracking</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                    <Button size="sm">Connect</Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Globe className="h-8 w-8 text-green-600" />
                    <div>
                      <div className="font-medium">Google Maps API</div>
                      <div className="text-sm text-muted-foreground">Location services and mapping</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-gray-100 text-gray-800">Not Connected</Badge>
                    <Button size="sm">Connect</Button>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h4 className="font-medium mb-4">API Settings</h4>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="api-rate-limit">API Rate Limit (requests/hour)</Label>
                      <Input id="api-rate-limit" type="number" defaultValue="1000" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="webhook-timeout">Webhook Timeout (seconds)</Label>
                      <Input id="webhook-timeout" type="number" defaultValue="30" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="text-base font-medium">API Access Logging</div>
                      <div className="text-sm text-muted-foreground">Log all API requests for monitoring</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
