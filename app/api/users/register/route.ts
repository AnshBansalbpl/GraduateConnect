import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { User } from "@/models/user"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
  try {
    await connectDB()
    const body = await req.json()
    const { name, email, password, role, profile } = body as {
      name: string
      email: string
      password: string
      role?: "jobPoster" | "alumni"
      profile?: any
    }

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const existing = await User.findOne({ email })
    if (existing) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const isAdmin = email === process.env.ADMIN_EMAIL
    const assignedRole = isAdmin ? "admin" : (role ?? "alumni")

    const user = await User.create({
      name,
      email,
      passwordHash,
      role: assignedRole,
      profile: profile || {},
    })

    return NextResponse.json({ id: user._id.toString(), email: user.email, role: user.role })
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Registration failed" }, { status: 500 })
  }
}
