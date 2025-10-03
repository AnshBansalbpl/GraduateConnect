import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { User } from "@/models/user"

export async function GET(req: Request) {
  await connectDB()
  const { searchParams } = new URL(req.url)
  const name = searchParams.get("name") || ""
  const year = searchParams.get("year")
  const department = searchParams.get("department") || ""
  const location = searchParams.get("location") || ""
  const industry = searchParams.get("industry") || ""

  const query: any = {
    role: { $in: ["alumni", "jobPoster", "admin"] },
    ...(name && { name: { $regex: name, $options: "i" } }),
    ...(department && { "profile.department": { $regex: department, $options: "i" } }),
    ...(location && { "profile.location": { $regex: location, $options: "i" } }),
    ...(industry && { "profile.industry": { $regex: industry, $options: "i" } }),
  }
  if (year) query["profile.graduationYear"] = Number(year)

  const users = await User.find(query).select("name email role profile").limit(50)
  return NextResponse.json(users)
}
