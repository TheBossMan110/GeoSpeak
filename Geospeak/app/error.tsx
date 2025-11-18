"use client"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 p-6">
      <div className="max-w-md rounded-xl border bg-white p-6 shadow">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error?.message || "An unexpected error occurred."}</p>
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => reset()}
            className="rounded-md bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800"
          >
            Try again
          </button>
          <a href="/" className="rounded-md border px-4 py-2 text-sm hover:bg-muted">
            Go home
          </a>
        </div>
      </div>
    </div>
  )
}
