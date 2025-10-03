import { auth } from "@/lib/auth"
import { JobForm } from "@/components/jobs/job-form"
import { JobList } from "@/components/jobs/job-list"

export default async function JobsPage() {
  const session = await auth()
  const canPost = session?.user.role === "jobPoster" || session?.user.role === "admin"

  return (
    <main className="mx-auto max-w-5xl p-6 grid gap-6">
      <h1 className="text-2xl font-semibold">Jobs</h1>
      {canPost && (
        <>
          <h2 className="text-xl font-medium">Post a Job</h2>
          <JobForm />
        </>
      )}
      <div>
        <h2 className="text-xl font-medium mb-2">Open Roles</h2>
        <JobList />
      </div>
    </main>
  )
}
