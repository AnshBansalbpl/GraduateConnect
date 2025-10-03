"use client"

import useSWR from "swr"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function JobList() {
  const [q, setQ] = useState("")
  const { data, isLoading, mutate } = useSWR(`/api/jobs?q=${encodeURIComponent(q)}`, fetcher)

  async function apply(jobId: string) {
    const coverLetter = prompt("Enter a short cover letter") || ""
    await fetch(`/api/jobs/${jobId}/apply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ coverLetter }),
    })
    alert("Application submitted")
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-2">
        <Input placeholder="Search jobs..." value={q} onChange={(e) => setQ(e.target.value)} />
        <Button onClick={() => mutate()}>Search</Button>
      </div>
      {isLoading && <div>Loading jobs...</div>}
      <ul className="grid gap-3">
        {data?.map((job: any) => (
          <li key={job._id} className="border border-border rounded-md p-4 bg-card text-card-foreground">
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold text-pretty">{job.title}</div>
              <div className="text-sm text-muted-foreground">{job.type}</div>
            </div>
            <div className="text-sm">
              {job.company} • {job.location}
            </div>
            <p className="text-sm mt-2">{job.description}</p>
            <div className="mt-3">
              <Button size="sm" onClick={() => apply(job._id)}>
                Apply
              </Button>
            </div>
          </li>
        ))}
        {!isLoading && !data?.length && <div>No jobs yet</div>}
      </ul>
    </div>
  )
}
