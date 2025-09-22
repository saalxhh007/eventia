import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const { role } = await request.json()

  const response = NextResponse.json({ message: "Login successful" })
  response.cookies.set("x-user-role", role, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // 1 day
    path: "/",
  })
  return response
}
