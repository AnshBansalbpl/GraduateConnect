import { DirectorySearch } from "@/components/directory/search"

export default function DirectoryPage() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-semibold mb-4">Alumni Directory</h1>
      <DirectorySearch />
    </main>
  )
}
