import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Post } from "@/models/post"
import { auth } from "@/lib/auth"

export async function GET() {
  await connectDB()
  const posts = await Post.find().sort({ createdAt: -1 }).limit(50)
  return NextResponse.json(posts)
}

export async function POST(req: Request) {
  await connectDB()
  const session = await auth()
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }
  const { title, slug, content, tags } = await req.json()
  if (!title || !slug) return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  const post = await Post.create({
    title,
    slug,
    content,
    tags: tags || [],
    authorId: session.user.id,
  })
  return NextResponse.json(post, { status: 201 })
}
