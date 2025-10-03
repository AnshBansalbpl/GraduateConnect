import { auth } from "@/lib/auth"
import { ProfileForm } from "@/components/profile/profile-form"
import Link from "next/link"

export default async function ProfilePage() {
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
          to edit your profile.
        </p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-3xl p-6 grid gap-4">
      <h1 className="text-2xl font-semibold">Edit Profile</h1>
      <ProfileForm />
    </main>
  )
}
