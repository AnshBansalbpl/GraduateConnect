import { auth } from "@/lib/auth"
import Link from "next/link"
import { Chat } from "@/components/messages/chat"

export default async function MessagesPage() {
  const session = await auth()
  if (!session) {
    return (
      <main className="mx-auto max-w-lg p-6">
        <h1 className="text-2xl font-semibold">Unauthorized</h1>
        <p className="mt-2 text-muted-foreground">
          Please{" "}
          <Link className="underline" href="/login">
            sign in
          </Link>{" "}
          to use messaging.
        </p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-3xl p-6 grid gap-4">
      <h1 className="text-2xl font-semibold">Messages</h1>
      <Chat />
    </main>
  )
}
