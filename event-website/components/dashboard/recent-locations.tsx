import { RootState } from "@/store";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { ArrowRight, Table } from "lucide-react";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Button } from "../ui/button";
import Link from "next/link";
import { Badge } from "../ui/badge";

interface RecentLocationsProps {
  className?: string
}

export function RecentLocations({ className }: RecentLocationsProps) {
  const [locations, setLocations] = useState<any[] | null>(null)
  const [hasMounted, setHasMounted] = useState(false)
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  
  const fetchRecentLocations = async () => {
    axios.get(`${apiUrl}/api/v1/stats/recent-locations`)
    .then(res => {
        setLocations(res.data)
    })
    .catch(() => {
        setLocations([])
    })
}
  useEffect(() => {
    setHasMounted(true)
    fetchRecentLocations()
  }, [])

  if (!hasMounted) return null

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Recent Locations</CardTitle>
        <CardDescription>
          You have {locations?.length || 0} Locations in your current cohort.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {locations?.length ? (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {locations.map((location) => (
                  <TableRow key={location.id}>
                    <TableCell className="font-medium">{location.name}</TableCell>
                    <TableCell>{location.category}</TableCell>
                    <TableCell>{location.price}</TableCell>
                    <TableCell>{location.capacity}</TableCell>
                    <TableCell>
                      <Badge variant={location.status === "active" ? "default" : "destructive"}>
                        {location.status === "active" ? "Active" : "Warning"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-4 flex justify-end">
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard/events">
                  View all Locations
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </>
        ) : (
          <p>No location available.</p>
        )}
      </CardContent>
    </Card>
  )
}