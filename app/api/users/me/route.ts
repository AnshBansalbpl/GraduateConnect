import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { connectDB } from "@/lib/db"
import { User } from "@/models/user"

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  await connectDB()
  const user = await User.findById(session.user.id).select("name email role profile")
  return NextResponse.json(user)
}

export async function PUT(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  await connectDB()
  const body = await req.json()
  const { name, profile } = body as {
    name?: string
    profile?: {
      graduationYear?: number
      department?: string
      location?: string
      industry?: string
      skills?: string[] | string
      linkedin?: string
      bio?: string
      avatarUrl?: string
    }
  }

  const updates: any = {}
  if (name) updates.name = name
  if (profile) {
    // normalize skills
    const skills = Array.isArray(profile.skills)
      ? profile.skills
      : typeof profile.skills === "string"
        ? profile.skills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : undefined

    updates.profile = {
      ...(profile.graduationYear !== undefined ? { graduationYear: Number(profile.graduationYear) } : {}),
      ...(profile.department ? { department: profile.department } : {}),
      ...(profile.location ? { location: profile.location } : {}),
      ...(profile.industry ? { industry: profile.industry } : {}),
      ...(skills ? { skills } : {}),
      ...(profile.linkedin ? { linkedin: profile.linkedin } : {}),
      ...(profile.bio ? { bio: profile.bio } : {}),
      ...(profile.avatarUrl ? { avatarUrl: profile.avatarUrl } : {}),
    }
  }

  const updated = await User.findByIdAndUpdate(session.user.id, { $set: updates }, { new: true }).select(
    "name email role profile",
  )
  return NextResponse.json(updated)
}
