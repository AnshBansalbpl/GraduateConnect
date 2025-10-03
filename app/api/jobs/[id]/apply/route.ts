import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Application } from "@/models/job"
import { auth } from "@/lib/auth"

export async function POST(req: Request, { params }: { params: { id: string } }) {
  await connectDB()
  const session = await auth()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  if (session.user.role !== "alumni" && session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }
  const { coverLetter, resumeUrl } = await req.json()
  const app = await Application.create({
    jobId: params.id,
    applicantId: session.user.id,
    coverLetter,
    resumeUrl,
  })
  return NextResponse.json(app, { status: 201 })
}
