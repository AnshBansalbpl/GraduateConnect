"use client"
import { useEffect, useState } from "react"
import type React from "react"

import useSWR from "swr"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

const fetcher = (u: string) => fetch(u).then((r) => r.json())

export function ProfileForm() {
  const { data, isLoading, mutate } = useSWR("/api/users/me", fetcher)
  const [form, setForm] = useState({
    name: "",
    graduationYear: "",
    department: "",
    location: "",
    industry: "",
    skills: "",
    linkedin: "",
    bio: "",
    avatarUrl: "",
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (data) {
      setForm({
        name: data.name || "",
        graduationYear: data.profile?.graduationYear?.toString?.() || "",
        department: data.profile?.department || "",
        location: data.profile?.location || "",
        industry: data.profile?.industry || "",
        skills: (data.profile?.skills || []).join(", "),
        linkedin: data.profile?.linkedin || "",
        bio: data.profile?.bio || "",
        avatarUrl: data.profile?.avatarUrl || "",
      })
    }
  }, [data])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    const res = await fetch("/api/users/me", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        profile: {
          graduationYear: form.graduationYear ? Number(form.graduationYear) : undefined,
          department: form.department,
          location: form.location,
          industry: form.industry,
          skills: form.skills,
          linkedin: form.linkedin,
          bio: form.bio,
          avatarUrl: form.avatarUrl,
        },
      }),
    })
    setSaving(false)
    if (res.ok) {
      setSaved(true)
      mutate()
    }
  }

  if (isLoading) return <div>Loading profile...</div>

  return (
    <form onSubmit={onSubmit} className="grid gap-4 bg-card text-card-foreground p-6 rounded-lg">
      <div className="grid gap-2">
        <Label>Full Name</Label>
        <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Graduation Year</Label>
          <Input value={form.graduationYear} onChange={(e) => setForm({ ...form, graduationYear: e.target.value })} />
        </div>
        <div className="grid gap-2">
          <Label>Department</Label>
          <Input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
        </div>
        <div className="grid gap-2">
          <Label>Location</Label>
          <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        </div>
        <div className="grid gap-2">
          <Label>Industry</Label>
          <Input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
        </div>
      </div>
      <div className="grid gap-2">
        <Label>Skills (comma-separated)</Label>
        <Input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
      </div>
      <div className="grid gap-2">
        <Label>LinkedIn URL</Label>
        <Input value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} />
      </div>
      <div className="grid gap-2">
        <Label>Avatar URL</Label>
        <Input value={form.avatarUrl} onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })} />
      </div>
      <div className="grid gap-2">
        <Label>Bio</Label>
        <Textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
      </div>
      <Button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Save Profile"}
      </Button>
      {saved && <div className="text-sm text-green-600">Profile updated</div>}
    </form>
  )
}
