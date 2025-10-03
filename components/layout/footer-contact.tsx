"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function FooterContact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setSending(false)
    setSent(res.ok)
  }

  return (
    <footer className="mt-12 border-t border-border pt-8">
      <div className="max-w-3xl mx-auto grid gap-4">
        <h2 className="text-xl font-semibold text-pretty">Get in touch</h2>
        <form onSubmit={onSubmit} className="grid gap-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div className="grid gap-1">
              <Label>Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="grid gap-1">
              <Label>Email</Label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="grid gap-1">
            <Label>Message</Label>
            <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          </div>
          <Button type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send"}
          </Button>
          {sent && <div className="text-sm text-green-600">Thanks! We'll be in touch.</div>}
        </form>
        <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} GraduateConnect Platform</p>
      </div>
    </footer>
  )
}
