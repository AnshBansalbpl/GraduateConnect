import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Event } from "@/models/event"
import { auth } from "@/lib/auth"

export async function GET() {
  await connectDB()
  const items = await Event.find().sort({ date: 1 }).limit(50)
  return NextResponse.json(items)
}

export async function POST(req: Request) {
  await connectDB()
  const session = await auth()
  if (!session || session.user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  const { title, description, date, location } = await req.json()
  if (!title || !date) return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  const evt = await Event.create({
    title,
    description,
    date: new Date(date),
    location,
    createdBy: session.user.id,
  })
  return NextResponse.json(evt, { status: 201 })
}
