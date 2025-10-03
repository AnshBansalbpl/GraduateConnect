import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Event } from "@/models/event"
import { auth } from "@/lib/auth"

export async function POST(req: Request, { params }: { params: { id: string } }) {
  await connectDB()
  const session = await auth()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const evt = await Event.findById(params.id)
  if (!evt) return NextResponse.json({ error: "Not found" }, { status: 404 })
  if (!evt.attendees.map((a: any) => a.toString()).includes(session.user.id)) {
    evt.attendees.push(session.user.id)
    await evt.save()
  }
  return NextResponse.json({ ok: true })
}
