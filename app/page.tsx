import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FooterContact } from "@/components/layout/footer-contact"

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="mx-auto max-w-5xl px-4 py-16 md:py-24">
        <header className="mb-10">
          <h1 className="text-3xl md:text-5xl font-semibold text-balance">
            GraduateConnect: Where Alumni and Students Grow Together
          </h1>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Connect, share opportunities, join events, and support your community — all in one modern platform.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Button asChild>
              <Link href="/register">Create Account</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </header>

        <div className="grid md:grid-cols-4 gap-4">
          <FeatureCard
            title="Alumni Directory"
            desc="Search alumni by name, year, department, and more."
            href="/directory"
          />
          <FeatureCard title="Job Portal" desc="Post and apply to roles tailored for alumni." href="/jobs" />
          <FeatureCard title="Events & News" desc="Discover upcoming events and campus updates." href="/events" />
          <FeatureCard title="Donate" desc="Make a pledge to support your community." href="/donate" />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="text-2xl font-semibold">Why GraduateConnect?</h2>
        <ul className="mt-4 grid md:grid-cols-2 gap-3 text-muted-foreground">
          <li>Role-based access for Admins, Job Posters, and Alumni</li>
          <li>Secure JWT auth with Google sign-in</li>
          <li>Responsive, dark UI using Tailwind</li>
          <li>Contact via Gmail SMTP</li>
        </ul>
      </section>

      <div className="mx-auto max-w-5xl px-4">
        <FooterContact />
      </div>
    </main>
  )
}

function FeatureCard({ title, desc, href }: { title: string; desc: string; href: string }) {
  return (
    <Link href={href} className="block border border-border rounded-lg p-4 hover:bg-muted transition-colors">
      <div className="text-lg font-medium">{title}</div>
      <p className="text-sm text-muted-foreground mt-2">{desc}</p>
    </Link>
  )
}
