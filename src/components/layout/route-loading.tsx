import { Skeleton } from '@/components/ui/skeleton'

/** Shown while a lazy route chunk is being downloaded. */
export function RouteLoading() {
  return (
    <div role="status" aria-busy="true" className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8">
      <span className="sr-only">Loading page…</span>
      <div className="space-y-3">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-32 rounded-xl" />
      </div>
      <Skeleton className="h-64 rounded-xl" />
    </div>
  )
}
