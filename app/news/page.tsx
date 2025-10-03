import { connectDB } from "@/lib/db"
import { Post } from "@/models/post"
import { auth } from "@/lib/auth"
import { PostForm } from "@/components/news/post-form"

export default async function NewsPage() {
  await connectDB()
  const posts = await Post.find().sort({ createdAt: -1 }).limit(50)
  const session = await auth()
  const isAdmin = session?.user.role === "admin"

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-semibold mb-4">News & Stories</h1>
      {isAdmin && (
        <div className="mb-6">
          <h2 className="text-xl font-medium mb-2">Publish a Post</h2>
          <PostForm />
        </div>
      )}
      <ul className="grid gap-3">
        {posts.map((p: any) => (
          <li key={p._id} className="border border-border rounded-md p-4 bg-card text-card-foreground">
            <div className="text-lg font-medium">{p.title}</div>
            <p className="text-sm text-muted-foreground mt-1">{new Date(p.createdAt).toLocaleDateString()}</p>
            <div className="mt-2 text-sm line-clamp-3">{p.content}</div>
          </li>
        ))}
        {!posts.length && <div>No news yet</div>}
      </ul>
    </main>
  )
}
