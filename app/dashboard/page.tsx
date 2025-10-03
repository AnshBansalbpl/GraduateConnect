import { auth } from "@/lib/auth"
import Link from "next/link"

export default async function Dashboard() {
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
          to access your dashboard.
        </p>
      </main>
    )
  }
  const role = session.user.role

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">Welcome, {session.user.name || "Member"}!</h1>
      <p className="text-muted-foreground mt-1">Role: {role}</p>

      <div className="mt-6 grid md:grid-cols-2 gap-3">
        {(role === "jobPoster" || role === "admin") && (
          <CardLink href="/jobs" title="Manage Jobs" desc="Post new roles for alumni" />
        )}
        {role === "admin" && (
          <>
            <CardLink href="/admin" title="Admin Panel" desc="Manage users, events, news" />
            <CardLink href="/events" title="Events" desc="Create and review RSVPs" />
          </>
        )}
        <CardLink href="/directory" title="Directory" desc="Find and connect with alumni" />
        <CardLink href="/news" title="News" desc="Latest updates and stories" />
      </div>
    </main>
  )
}

function CardLink({ href, title, desc }: { href: string; title: string; desc: string }) {
  return (
    <Link href={href} className="block border border-border rounded-lg p-4 hover:bg-muted transition-colors">
      <div className="font-medium">{title}</div>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </Link>
  )
}
