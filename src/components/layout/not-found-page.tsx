import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <main id="main-content" className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-4 py-16">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        The page you are looking for does not exist in this demo.
      </p>
      <Link
        to="/"
        className="inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        Back to home
      </Link>
    </main>
  )
}
