import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Donation } from "@/models/donation"
import { auth } from "@/lib/auth"

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  await connectDB()
  const items = await Donation.find().sort({ createdAt: -1 }).limit(200)
  return NextResponse.json(items)
}

export async function POST(req: Request) {
  await connectDB()
  const { name, email, amount, message } = await req.json()
  if (!name || !email || amount === undefined) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  }
  const pledge = await Donation.create({
    name,
    email,
    amount: Number(amount),
    message: message ? String(message).slice(0, 1000) : undefined,
  })
  return NextResponse.json(pledge, { status: 201 })
}
