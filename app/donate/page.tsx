"use client"
import { useState } from "react"
import type React from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export default function DonatePage() {
  const [form, setForm] = useState({ name: "", email: "", amount: "", message: "" })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const res = await fetch("/api/donations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        amount: Number(form.amount || 0),
        message: form.message,
      }),
    })
    setLoading(false)
    if (res.ok) {
      setDone(true)
      setForm({ name: "", email: "", amount: "", message: "" })
    }
  }

  return (
    <main className="mx-auto max-w-lg p-6 grid gap-4">
      <h1 className="text-2xl font-semibold">Make a Pledge</h1>
      <p className="text-muted-foreground text-sm">
        This is a simulation form. No payments are processed, but your pledge will be recorded.
      </p>
      <form onSubmit={onSubmit} className="grid gap-3 bg-card text-card-foreground p-4 rounded-lg">
        <div className="grid gap-2">
          <Label>Name</Label>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div className="grid gap-2">
          <Label>Email</Label>
          <Input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label>Amount (USD)</Label>
          <Input
            type="number"
            min="0"
            step="1"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label>Message (optional)</Label>
          <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Pledge"}
        </Button>
        {done && <div className="text-sm text-green-600">Thank you for your pledge!</div>}
      </form>
    </main>
  )
}
