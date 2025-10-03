"use client"
import { useState } from "react"
import type React from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export function PostForm() {
  const [form, setForm] = useState({ title: "", slug: "", content: "", tags: "" })
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const res = await fetch("/api/news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.title,
        slug: form.slug,
        content: form.content,
        tags: form.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      }),
    })
    setLoading(false)
    if (res.ok) {
      setForm({ title: "", slug: "", content: "", tags: "" })
      router.refresh()
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 bg-card text-card-foreground p-4 rounded-lg">
      <div className="grid md:grid-cols-2 gap-3">
        <div className="grid gap-2">
          <Label>Title</Label>
          <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        </div>
        <div className="grid gap-2">
          <Label>Slug</Label>
          <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required />
        </div>
      </div>
      <div className="grid gap-2">
        <Label>Tags (comma-separated)</Label>
        <Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
      </div>
      <div className="grid gap-2">
        <Label>Content</Label>
        <Textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Publishing..." : "Publish Post"}
      </Button>
    </form>
  )
}
