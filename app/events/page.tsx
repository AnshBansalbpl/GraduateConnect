import { connectDB } from "@/lib/db"
import { Event } from "@/models/event"
import Link from "next/link"
import { auth } from "@/lib/auth"
import { EventForm } from "@/components/events/event-form"

export default async function EventsPage() {
  await connectDB()
  const events = await Event.find().sort({ date: 1 }).limit(50)
  const session = await auth()
  const isAdmin = session?.user.role === "admin"

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-semibold mb-4">Upcoming Events</h1>
      {isAdmin && (
        <div className="mb-6">
          <h2 className="text-xl font-medium mb-2">Create Event</h2>
          <EventForm />
        </div>
      )}
      <ul className="grid gap-3">
        {events.map((e: any) => (
          <li key={e._id} className="border border-border rounded-md p-4 bg-card text-card-foreground">
            <div className="flex items-center justify-between">
              <div className="text-lg font-medium">{e.title}</div>
              <div className="text-sm text-muted-foreground">{new Date(e.date).toLocaleString()}</div>
            </div>
            <p className="text-sm mt-2">{e.description}</p>
            <div className="mt-3">
              <Link className="underline text-sm" href={`/api/events/${e._id}/rsvp`} prefetch={false}>
                RSVP
              </Link>
            </div>
          </li>
        ))}
        {!events.length && <div>No events scheduled</div>}
      </ul>
    </main>
  )
}
