export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center px-4">
      <div className="text-center">
        <h1 className="text-3xl font-bold">404 — Page not found</h1>
        <p className="mt-2 text-muted-foreground">The page you’re looking for doesn’t exist.</p>
        <a href="/" className="mt-4 inline-block rounded-md border px-4 py-2 hover:bg-muted">
          Go home
        </a>
      </div>
    </main>
  )
}
