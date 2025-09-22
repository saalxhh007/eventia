import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center bg-custom-light-cream text-foreground py-12 md:py-24 lg:py-32 text-center">
        <h1 className="text-4xl font-bold mb-4">Admin Dashboard</h1>
        <p className="text-lg text-muted-foreground mb-8">Welcome, Admin! You have full access to all features.</p>
        <div className="flex gap-4">
          <Link href="/location-admin">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Go to Location Admin Panel
            </Button>
          </Link>
          <Link href="/user-dashboard">
            <Button
              variant="outline"
              className="bg-custom-light-cream text-foreground border-custom-dark-teal hover:bg-custom-peach/20"
            >
              Go to User Dashboard
            </Button>
          </Link>
          <Link href="/api/logout">
            <Button variant="destructive">Logout</Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
