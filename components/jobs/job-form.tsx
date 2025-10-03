"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from "next/navigation"

export function JobForm() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
    description: "",
  })
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setLoading(false)
    if (res.ok) router.refresh()
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 bg-card text-card-foreground p-4 rounded-lg">
      <div className="grid gap-2">
        <Label>Title</Label>
        <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
      </div>
      <div className="grid gap-2">
        <Label>Company</Label>
        <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
      </div>
      <div className="grid gap-2">
        <Label>Location</Label>
        <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
      </div>
      <div className="grid gap-2">
        <Label>Type</Label>
        <select
          className="h-10 rounded-md bg-background text-foreground border border-border px-3"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Contract</option>
          <option>Internship</option>
          <option>Other</option>
        </select>
      </div>
      <div className="grid gap-2">
        <Label>Description</Label>
        <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Posting..." : "Post Job"}
      </Button>
    </form>
  )
}
