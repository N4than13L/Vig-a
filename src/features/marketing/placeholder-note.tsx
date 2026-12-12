import type { ReactNode } from 'react'

/** Marks sample copy, prices or media that the author replaces before launch. */
export function PlaceholderNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed px-3 py-2 text-xs text-muted-foreground">
      <span className="font-medium text-foreground">Placeholder:</span> {children}
    </p>
  )
}
