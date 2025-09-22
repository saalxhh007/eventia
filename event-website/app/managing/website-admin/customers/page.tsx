"use client"

import { CustomersList } from "@/components/dashboard/customers-list";
import { DashboardShell } from "@/components/dashboard/dashbaord-shell";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { RootState } from "@/store";
import { useSelector } from "react-redux";

export default function BookingsPage() {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const role = useSelector((state: RootState) => state.auth.role);
  
  if (!isAuthenticated || role !== 'website_admin') {
    return null;
  }
  return (
    <DashboardShell>
      <DashboardHeader heading="Customers" text="Manage customers events for your Website." />
      <CustomersList />
    </DashboardShell>
  )
}