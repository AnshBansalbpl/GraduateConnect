"use client"
import { useSearchParams } from "next/navigation"
import useSWR from "swr"
import { useEffect, useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const fetcher = (u: string) => fetch(u).then((r) => r.json())

export function Chat() {
  const sp = useSearchParams()
  const userId = sp.get("userId") || ""
  const { data, isLoading, mutate } = useSWR(userId ? `/api/messages?userId=${userId}` : null, fetcher, {
    refreshInterval: 2000,
  })
  const [text, setText] = useState("")
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [data])

  async function send() {
    if (!text.trim() || !userId) return
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ recipientId: userId, content: text }),
    })
    setText("")
    mutate()
  }

  return (
    <div className="grid gap-4">
      {!userId && (
        <div className="text-sm text-muted-foreground">
          Select a user to chat with from the{" "}
          <Link className="underline" href="/directory">
            directory
          </Link>
          .
        </div>
      )}

      <div className="h-[50vh] border border-border rounded-md p-3 overflow-y-auto bg-card text-card-foreground">
        {isLoading && <div>Loading messages...</div>}
        {data?.map((m: any) => (
          <div key={m._id} className="py-1">
            <div className="text-xs text-muted-foreground">{new Date(m.createdAt).toLocaleTimeString()}</div>
            <div className="text-sm">{m.content}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="flex items-center gap-2">
        <Input
          placeholder={userId ? "Type a message..." : "Choose a user in the directory to start"}
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!userId}
        />
        <Button onClick={send} disabled={!userId || !text.trim()}>
          Send
        </Button>
      </div>
    </div>
  )
}
