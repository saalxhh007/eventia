"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, TrendingDown, Users, DollarSign, Percent, Building2, Search, Filter, Download } from "lucide-react"

// Mock data for commissions
const commissionMetrics = {
  totalCommissions: 45680.5,
  monthlyCommissions: 8920.3,
  averageRate: 12.5,
  topAgent: "Sarah Johnson",
  totalAgents: 24,
  activeVenues: 18,
}

const monthlyCommissionData = [
  { month: "Jan", commissions: 3200, bookings: 45, rate: 11.2 },
  { month: "Feb", commissions: 4100, bookings: 52, rate: 12.1 },
  { month: "Mar", commissions: 3800, bookings: 48, rate: 11.8 },
  { month: "Apr", commissions: 5200, bookings: 67, rate: 13.2 },
  { month: "May", commissions: 6800, bookings: 78, rate: 14.1 },
  { month: "Jun", commissions: 7200, bookings: 82, rate: 14.8 },
  { month: "Jul", commissions: 8920, bookings: 95, rate: 15.2 },
]

const agentPerformance = [
  {
    id: 1,
    name: "Sarah Johnson",
    totalCommissions: 12450.8,
    bookings: 156,
    rate: 15.2,
    status: "active",
    venue: "Grand Plaza Hotel",
  },
  {
    id: 2,
    name: "Mike Chen",
    totalCommissions: 9870.5,
    bookings: 134,
    rate: 14.1,
    status: "active",
    venue: "City Convention Center",
  },
  {
    id: 3,
    name: "Emma Davis",
    totalCommissions: 8920.3,
    bookings: 128,
    rate: 13.8,
    status: "active",
    venue: "Riverside Gardens",
  },
  {
    id: 4,
    name: "James Wilson",
    totalCommissions: 7650.2,
    bookings: 112,
    rate: 12.9,
    status: "active",
    venue: "Downtown Arena",
  },
  {
    id: 5,
    name: "Lisa Rodriguez",
    totalCommissions: 6540.1,
    bookings: 98,
    rate: 12.2,
    status: "inactive",
    venue: "Beachfront Resort",
  },
]

const venueCommissions = [
  { name: "Grand Plaza Hotel", commissions: 15680.5, percentage: 34.3, color: "hsl(var(--chart-1))" },
  { name: "City Convention Center", commissions: 12450.3, percentage: 27.2, color: "hsl(var(--chart-2))" },
  { name: "Riverside Gardens", commissions: 8920.8, percentage: 19.5, color: "hsl(var(--chart-3))" },
  { name: "Downtown Arena", commissions: 5640.2, percentage: 12.3, color: "hsl(var(--chart-4))" },
  { name: "Beachfront Resort", commissions: 2988.7, percentage: 6.5, color: "hsl(var(--chart-5))" },
]

const commissionRateData = [
  { range: "0-5%", agents: 2, color: "hsl(var(--chart-1))" },
  { range: "5-10%", agents: 5, color: "hsl(var(--chart-2))" },
  { range: "10-15%", agents: 12, color: "hsl(var(--chart-3))" },
  { range: "15-20%", agents: 4, color: "hsl(var(--chart-4))" },
  { range: "20%+", agents: 1, color: "hsl(var(--chart-5))" },
]

export default function CommissionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortBy, setSortBy] = useState("commissions")

  const filteredAgents = agentPerformance
    .filter((agent) => {
      const matchesSearch =
        agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agent.venue.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === "all" || agent.status === statusFilter
      return matchesSearch && matchesStatus
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "commissions":
          return b.totalCommissions - a.totalCommissions
        case "bookings":
          return b.bookings - a.bookings
        case "rate":
          return b.rate - a.rate
        default:
          return 0
      }
    })

  return (
    <div className="min-h-screen bg-background p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground text-balance">Commissions Dashboard</h1>
          <p className="text-muted-foreground mt-2">Track agent performance and commission analytics</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Advanced Filters
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <Card className="col-span-1 xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Commissions</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${commissionMetrics.totalCommissions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              +12.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${commissionMetrics.monthlyCommissions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+8.2% vs last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rate</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{commissionMetrics.averageRate}%</div>
            <p className="text-xs text-muted-foreground">Across all agents</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Agents</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{commissionMetrics.totalAgents}</div>
            <p className="text-xs text-muted-foreground">+2 new this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Venues</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{commissionMetrics.activeVenues}</div>
            <p className="text-xs text-muted-foreground">Generating revenue</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Commission Trends */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Commission Trends</CardTitle>
            <CardDescription>Monthly commission earnings and booking volume</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyCommissionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="commissions" fill="hsl(var(--chart-1))" name="Commissions ($)" />
                <Line yAxisId="right" type="monotone" dataKey="rate" stroke="hsl(var(--chart-2))" name="Avg Rate (%)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Venue Commission Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Venue Performance</CardTitle>
            <CardDescription>Commission distribution by venue</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={venueCommissions}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="commissions"
                >
                  {venueCommissions.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Commissions"]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Commission Rate Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Rate Distribution</CardTitle>
            <CardDescription>Number of agents by commission rate</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={commissionRateData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="agents" fill="hsl(var(--chart-3))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Agent Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Agent Performance</CardTitle>
          <CardDescription>Detailed breakdown of individual agent commissions and metrics</CardDescription>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search agents or venues..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Agents</SelectItem>
                <SelectItem value="active">Active Only</SelectItem>
                <SelectItem value="inactive">Inactive Only</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="commissions">Total Commissions</SelectItem>
                <SelectItem value="bookings">Total Bookings</SelectItem>
                <SelectItem value="rate">Commission Rate</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agent</TableHead>
                <TableHead>Primary Venue</TableHead>
                <TableHead>Total Commissions</TableHead>
                <TableHead>Bookings</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Performance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAgents.map((agent) => (
                <TableRow key={agent.id}>
                  <TableCell className="font-medium">{agent.name}</TableCell>
                  <TableCell>{agent.venue}</TableCell>
                  <TableCell>${agent.totalCommissions.toLocaleString()}</TableCell>
                  <TableCell>{agent.bookings}</TableCell>
                  <TableCell>{agent.rate}%</TableCell>
                  <TableCell>
                    <Badge variant={agent.status === "active" ? "default" : "secondary"}>{agent.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {agent.rate >= 14 ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : agent.rate >= 12 ? (
                        <TrendingUp className="w-4 h-4 text-yellow-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                      <span className="text-sm text-muted-foreground">
                        {agent.rate >= 14 ? "Excellent" : agent.rate >= 12 ? "Good" : "Needs Improvement"}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
