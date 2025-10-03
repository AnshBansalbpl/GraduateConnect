import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Job } from "@/models/job"
import { auth } from "@/lib/auth"

export async function GET(req: Request) {
  await connectDB()
  const { searchParams } = new URL(req.url)
  const q = searchParams.get("q") || ""
  const jobs = await Job.find(
    q
      ? {
          $or: [
            { title: { $regex: q, $options: "i" } },
            { company: { $regex: q, $options: "i" } },
            { description: { $regex: q, $options: "i" } },
          ],
        }
      : {},
  )
    .populate("postedBy", "name email")
    .sort({ createdAt: -1 })
    .limit(50)

  return NextResponse.json(jobs)
}

export async function POST(req: Request) {
  await connectDB()
  const session = await auth()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const role = session.user.role
  if (!(role === "jobPoster" || role === "admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }
  const body = await req.json()
  const { title, company, location, type, description } = body
  if (!title || !company) return NextResponse.json({ error: "Missing fields" }, { status: 400 })

  const job = await Job.create({
    title,
    company,
    location,
    type,
    description,
    postedBy: session.user.id,
  })
  return NextResponse.json(job, { status: 201 })
}
