import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { SkipToContent } from '@/components/layout/skip-link'
import { ThemeToggle } from '@/components/layout/theme-toggle'

type AuthLayoutProps = {
  title: string
  description: string
  children: ReactNode
}

export function AuthLayout({ title, description, children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SkipToContent />
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-2">
          {/* TODO(brand): replace with the project wordmark once defined. */}
          <Link
            to="/"
            className="inline-flex min-h-11 items-center rounded-md px-1 text-sm font-semibold tracking-tight"
          >
            [BRAND]
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main id="main-content" className="flex flex-1 justify-center px-4 py-10 sm:py-16">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          <div className="mt-6">{children}</div>
        </div>
      </main>
      <footer className="border-t px-4 py-4 text-center text-xs text-muted-foreground">
        Simulated authentication. Use fictional credentials only.
      </footer>
    </div>
  )
}
