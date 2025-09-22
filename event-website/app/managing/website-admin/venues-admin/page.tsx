"use client"

import { DashboardShell } from "@/components/dashboard/dashbaord-shell";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { LocationAdminList } from "@/components/dashboard/location-admin-list";
import { RootState } from "@/store";
import { useSelector } from "react-redux";

export default function VenuesAdminPage() {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const role = useSelector((state: RootState) => state.auth.role);
  
  if (!isAuthenticated || role !== 'website_admin') {
    return null;
  }
  
  return (
    <DashboardShell>
      <DashboardHeader heading="Locations Admin" text="Manage Admins of The Venues for your Website." />
      <LocationAdminList />
    </DashboardShell>
  )
}