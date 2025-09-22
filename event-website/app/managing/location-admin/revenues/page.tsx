"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, TrendingUp, Calendar, Percent, Download, Plus, Gift } from "lucide-react"
import Navbar from "@/components/navbar"

export default function MyRevenuePage() {
  const revenueStats = [
    {
      title: "Total Revenue",
      value: "$45,280",
      change: "+18%",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "This Month",
      value: "$8,450",
      change: "+12%",
      icon: Calendar,
      color: "text-blue-600",
    },
    {
      title: "Commission Rate",
      value: "10%",
      change: "Standard",
      icon: Percent,
      color: "text-purple-600",
    },
    {
      title: "Growth Rate",
      value: "+15.3%",
      change: "vs last month",
      icon: TrendingUp,
      color: "text-orange-600",
    },
  ]

  const monthlyEarnings = [
    { month: "Jan", revenue: 6500, commission: 650, net: 5850 },
    { month: "Feb", revenue: 8200, commission: 820, net: 7380 },
    { month: "Mar", revenue: 8450, commission: 845, net: 7605 },
    { month: "Apr", revenue: 7800, commission: 780, net: 7020 },
    { month: "May", revenue: 9200, commission: 920, net: 8280 },
    { month: "Jun", revenue: 8650, commission: 865, net: 7785 },
  ]

  const promoCodes = [
    {
      id: "SPRING2024",
      discount: "15%",
      usage: "12/50",
      expires: "2024-04-30",
      status: "active",
    },
    {
      id: "WEDDING20",
      discount: "20%",
      usage: "8/25",
      expires: "2024-06-30",
      status: "active",
    },
    {
      id: "CORPORATE10",
      discount: "10%",
      usage: "25/100",
      expires: "2024-12-31",
      status: "active",
    },
  ]

  const commissionReport = [
    {
      date: "2024-03-01",
      booking: "BK001",
      event: "Tech Conference",
      revenue: "$15,000",
      commission: "$1,500",
      status: "paid",
    },
    {
      date: "2024-03-05",
      booking: "BK003",
      event: "Wedding Reception",
      revenue: "$12,000",
      commission: "$1,200",
      status: "paid",
    },
    {
      date: "2024-03-10",
      booking: "BK005",
      event: "Corporate Training",
      revenue: "$5,500",
      commission: "$550",
      status: "pending",
    },
  ]

  return (
    <div>
        <Navbar/>
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                <h1 className="text-3xl font-bold text-foreground">Revenue Management</h1>
                <p className="text-muted-foreground mt-1">
                    Track your earnings, manage promotions, and view commission reports
                </p>
                </div>
                <div className="flex gap-2">
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Report
                </Button>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Promo Code
                </Button>
                </div>
            </div>

            {/* Revenue Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {revenueStats.map((stat, index) => (
                <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </CardHeader>
                    <CardContent>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">
                        <span className="text-green-600">{stat.change}</span>
                    </p>
                    </CardContent>
                </Card>
                ))}
            </div>

            <Tabs defaultValue="earnings" className="space-y-6">
                <TabsList>
                <TabsTrigger value="earnings">Earnings</TabsTrigger>
                <TabsTrigger value="commission">Commission Report</TabsTrigger>
                <TabsTrigger value="promos">Promo Codes</TabsTrigger>
                <TabsTrigger value="discounts">Discounts</TabsTrigger>
                </TabsList>

                <TabsContent value="earnings" className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                    <Card>
                    <CardHeader>
                        <CardTitle>Monthly Earnings</CardTitle>
                        <CardDescription>Revenue breakdown over the past 6 months</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                        {monthlyEarnings.map((data, index) => (
                            <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                            <div className="font-medium">{data.month} 2024</div>
                            <div className="grid grid-cols-3 gap-6 text-right text-sm">
                                <div>
                                <div className="font-medium">${data.revenue.toLocaleString()}</div>
                                <div className="text-muted-foreground">Revenue</div>
                                </div>
                                <div>
                                <div className="font-medium text-red-600">-${data.commission.toLocaleString()}</div>
                                <div className="text-muted-foreground">Commission</div>
                                </div>
                                <div>
                                <div className="font-medium text-green-600">${data.net.toLocaleString()}</div>
                                <div className="text-muted-foreground">Net</div>
                                </div>
                            </div>
                            </div>
                        ))}
                        </div>
                    </CardContent>
                    </Card>

                    <Card>
                    <CardHeader>
                        <CardTitle>Revenue Sources</CardTitle>
                        <CardDescription>Breakdown of revenue by booking type</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                            <div className="font-medium">Corporate Events</div>
                            <div className="text-sm text-muted-foreground">Conferences, meetings, training</div>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-blue-600">$28,450</div>
                            <div className="text-sm text-muted-foreground">63%</div>
                        </div>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                            <div className="font-medium">Weddings</div>
                            <div className="text-sm text-muted-foreground">Wedding receptions, ceremonies</div>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-pink-600">$12,830</div>
                            <div className="text-sm text-muted-foreground">28%</div>
                        </div>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                            <div className="font-medium">Social Events</div>
                            <div className="text-sm text-muted-foreground">Parties, celebrations</div>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-purple-600">$4,000</div>
                            <div className="text-sm text-muted-foreground">9%</div>
                        </div>
                        </div>
                    </CardContent>
                    </Card>
                </div>
                </TabsContent>

                <TabsContent value="commission" className="space-y-6">
                <Card>
                    <CardHeader>
                    <CardTitle>Commission Report</CardTitle>
                    <CardDescription>Detailed breakdown of platform commissions</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <div className="rounded-md border">
                        <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                            <tr className="border-b bg-muted/50">
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Date</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Booking</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Event</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Revenue</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                                Commission
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                            </tr>
                            </thead>
                            <tbody>
                            {commissionReport.map((item, index) => (
                                <tr key={index} className="border-b">
                                <td className="h-12 px-4 align-middle">{item.date}</td>
                                <td className="h-12 px-4 align-middle">
                                    <span className="font-medium">{item.booking}</span>
                                </td>
                                <td className="h-12 px-4 align-middle">{item.event}</td>
                                <td className="h-12 px-4 align-middle">
                                    <span className="font-medium">{item.revenue}</span>
                                </td>
                                <td className="h-12 px-4 align-middle">
                                    <span className="font-medium text-red-600">{item.commission}</span>
                                </td>
                                <td className="h-12 px-4 align-middle">
                                    <Badge
                                    className={
                                        item.status === "paid" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                                    }
                                    >
                                    {item.status}
                                    </Badge>
                                </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        </div>
                    </div>
                    </CardContent>
                </Card>
                </TabsContent>

                <TabsContent value="promos" className="space-y-6">
                <Card>
                    <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Gift className="h-5 w-5" />
                        Promo Codes
                    </CardTitle>
                    <CardDescription>Manage promotional codes to attract more customers</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <div className="space-y-4 mb-6">
                        {promoCodes.map((promo, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                            <div className="flex-1">
                            <div className="font-medium text-lg">{promo.id}</div>
                            <div className="text-sm text-muted-foreground">
                                {promo.discount} discount • Expires {promo.expires}
                            </div>
                            </div>
                            <div className="flex items-center gap-4">
                            <div className="text-right">
                                <div className="font-medium">{promo.usage}</div>
                                <div className="text-sm text-muted-foreground">Used</div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">{promo.status}</Badge>
                            <Button variant="outline" size="sm">
                                Edit
                            </Button>
                            </div>
                        </div>
                        ))}
                    </div>

                    <Card className="border-dashed">
                        <CardContent className="pt-6">
                        <div className="text-center">
                            <Gift className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <div className="text-lg font-medium mb-2">Create New Promo Code</div>
                            <div className="text-muted-foreground mb-4">
                            Attract more customers with special discounts and promotions
                            </div>
                            <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Create Promo Code
                            </Button>
                        </div>
                        </CardContent>
                    </Card>
                    </CardContent>
                </Card>
                </TabsContent>

                <TabsContent value="discounts" className="space-y-6">
                <Card>
                    <CardHeader>
                    <CardTitle>Discount Management</CardTitle>
                    <CardDescription>Set up automatic discounts and special offers</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                        <Label htmlFor="early-bird">Early Bird Discount (%)</Label>
                        <Input id="early-bird" type="number" placeholder="10" className="mt-2" />
                        <div className="text-sm text-muted-foreground mt-1">
                            Discount for bookings made 30+ days in advance
                        </div>
                        </div>
                        <div>
                        <Label htmlFor="bulk-discount">Bulk Booking Discount (%)</Label>
                        <Input id="bulk-discount" type="number" placeholder="15" className="mt-2" />
                        <div className="text-sm text-muted-foreground mt-1">Discount for bookings with 200+ attendees</div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                        <Label htmlFor="repeat-customer">Repeat Customer Discount (%)</Label>
                        <Input id="repeat-customer" type="number" placeholder="5" className="mt-2" />
                        <div className="text-sm text-muted-foreground mt-1">
                            Discount for customers with 3+ previous bookings
                        </div>
                        </div>
                        <div>
                        <Label htmlFor="last-minute">Last Minute Discount (%)</Label>
                        <Input id="last-minute" type="number" placeholder="20" className="mt-2" />
                        <div className="text-sm text-muted-foreground mt-1">Discount for bookings made within 7 days</div>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                        <div className="flex items-center justify-between">
                        <div>
                            <div className="font-medium">Automatic Discount Application</div>
                            <div className="text-sm text-muted-foreground">
                            Automatically apply eligible discounts to bookings
                            </div>
                        </div>
                        <Button variant="outline">Configure</Button>
                        </div>
                    </div>
                    </CardContent>
                </Card>
                </TabsContent>
            </Tabs>
        </div>
    </div>
  )
}
