"use client"

import useSWR from "swr"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import Link from "next/link"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function DirectorySearch() {
  const [form, setForm] = useState({
    name: "",
    year: "",
    department: "",
    location: "",
    industry: "",
  })
  const query = new URLSearchParams(
    Object.entries(form).reduce((acc: any, [k, v]) => {
      if (v) acc[k] = v
      return acc
    }, {}),
  ).toString()
  const { data, isLoading, mutate } = useSWR(`/api/directory/search?${query}`, fetcher)

  return (
    <div className="grid gap-6">
      <div className="grid gap-3 bg-card text-card-foreground p-4 rounded-lg">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <Label>Name</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <Label>Graduation Year</Label>
            <Input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
          </div>
          <div>
            <Label>Department</Label>
            <Input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
          </div>
          <div>
            <Label>Location</Label>
            <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div>
            <Label>Industry</Label>
            <Input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => mutate()} disabled={isLoading}>
            Search
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setForm({ name: "", year: "", department: "", location: "", industry: "" })
            }}
          >
            Reset
          </Button>
        </div>
      </div>

      <div className="grid gap-3">
        {isLoading && <div>Searching...</div>}
        {data?.length ? (
          <ul className="grid gap-2">
            {data.map((u: any) => (
              <li key={u._id} className="border border-border rounded-md p-3">
                <div className="font-medium">{u.name}</div>
                <div className="text-muted-foreground text-sm">{u.email}</div>
                <div className="text-sm">
                  {[u.profile?.department, u.profile?.industry, u.profile?.location, u.profile?.graduationYear]
                    .filter(Boolean)
                    .join(" • ")}
                </div>
                <div className="mt-2">
                  <Link className="text-sm underline" href={`/messages?userId=${u._id}`}>
                    Message
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          !isLoading && <div>No results</div>
        )}
      </div>
    </div>
  )
}
