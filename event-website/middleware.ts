import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // const userRole = request.cookies.get("x-user-role")?.value || "guest"
  // const pathname = request.nextUrl.pathname

  // Define protected routes and their required roles
  const protectedRoutes: Record<string, string[]> = {
    // "/admin": ["admin"],
    // "/location_admin": ["admin", "location_admin"],
    // "/website_admin": ["admin", "location_admin", "user"],
  }

  // Public routes that don't require authentication
  const publicRoutes = ["/", "/suggestion", "/site-map", "/contact-us", "/login", "/api/login", "/api/logout"]

  // If the user is trying to access a public route, allow it
  // if (publicRoutes.includes(pathname)) {
  //   // If logged in user tries to access login page, redirect to their dashboard
  //   if (pathname === "/login" && userRole !== "guest") {
  //     if (userRole === "admin") return NextResponse.redirect(new URL("/admin", request.url))
  //     if (userRole === "location_admin") return NextResponse.redirect(new URL("/location-admin", request.url))
  //     if (userRole === "user") return NextResponse.redirect(new URL("/user-dashboard", request.url))
  //   }
  //   return NextResponse.next()
  // }

  // // Check if the requested path is a protected route
  // const requiredRoles = protectedRoutes[pathname]

  // if (requiredRoles) {
  //   // If the user's role is not among the required roles, redirect to login
  //   if (!requiredRoles.includes(userRole)) {
  //     return NextResponse.redirect(new URL("/login", request.url))
  //   }
  // }

  // // Allow access if the user has the required role or if it's not a protected route
  // return NextResponse.next()
}

export const config = {
  // matcher: [
  //   /*
  //    * Match all request paths except for the ones starting with:
  //    * - _next/static (static files)
  //    * - _next/image (image optimization files)
  //    * - favicon.ico (favicon file)
  //    * - api/login (login API route)
  //    * - api/logout (logout API route)
  //    */
  //   "/((?!api/login|api/logout|_next/static|_next/image|favicon.ico).*)",
  // ],
}
