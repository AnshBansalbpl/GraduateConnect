import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { connectDB } from "@/lib/db"
import { Message } from "@/models/message"
import { User } from "@/models/user"

export async function GET(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { searchParams } = new URL(req.url)
  const userId = searchParams.get("userId")
  if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 })
  await connectDB()
  // verify other user exists (optional)
  const other = await User.findById(userId).select("_id")
  if (!other) return NextResponse.json({ error: "Not found" }, { status: 404 })

  const msgs = await Message.find({
    $or: [
      { senderId: session.user.id, recipientId: userId },
      { senderId: userId, recipientId: session.user.id },
    ],
  })
    .sort({ createdAt: 1 })
    .limit(200)

  return NextResponse.json(msgs)
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { recipientId, content } = await req.json()
  if (!recipientId || !content) return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  await connectDB()
  const msg = await Message.create({
    senderId: session.user.id,
    recipientId,
    content: String(content).slice(0, 2000),
  })
  return NextResponse.json(msg, { status: 201 })
}
