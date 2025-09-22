"use client"

import { BookingAllocation } from "@/components/dashboard/booking-allocation";
import { DashboardShell } from "@/components/dashboard/dashbaord-shell";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { LocationsAvailability } from "@/components/dashboard/locations-availability";
import { Performance } from "@/components/dashboard/performance";
import { RecentLocations } from "@/components/dashboard/recent-locations";
import { StatesDistribution } from "@/components/dashboard/states-distribution";
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines";
import { RootState } from "@/store";
import { Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function WebsiteAdminDashboard() {
  const [loading, setLoading] = useState(true);
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const role = useSelector((state: RootState) => state.auth.role);
  const router = useRouter()
    
  useEffect(() => {
    if (!isAuthenticated || role !== 'website_admin') {
      router.push('/unauthorized')
    } else {
      setLoading(false)
    }
  }, [isAuthenticated, role, router]);
  
  if (loading) {
    return <Loader/>
  }
if (!isAuthenticated || role !== 'website_admin') {
  return <p>Redirecting...</p>;
}
  else {
  return (
    <DashboardShell>
      <DashboardHeader heading="Dashboard" text="Welcome to Your admin dashboard." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-4">
        <Performance/>
        <StatesDistribution />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-4">
        <RecentLocations className="col-span-4" />
        <div className="col-span-3 space-y-4">
          <UpcomingDeadlines />
          {/* <UpcomingEvents /> */}
          <LocationsAvailability />
          <BookingAllocation />
        </div>
      </div>
    </DashboardShell>
  )
    }
}