import { Link, NavLink, Outlet } from 'react-router'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'
import { SkipToContent } from './skip-link'
import { ThemeToggle } from './theme-toggle'

type NavItem = {
  to: string
  label: string
}

const NAV_ITEMS: NavItem[] = [
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/faq', label: 'FAQ' },
]

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return cn(
    'inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
    isActive && 'text-foreground',
  )
}

function PublicNav({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-1">
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} className={navLinkClassName}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function PublicLayout() {
  const { session } = useAuth()

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SkipToContent />
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-2">
          <div className="flex min-w-0 items-center gap-4">
            {/* TODO(brand): replace with the project wordmark once defined. */}
            <Link
              to="/"
              className="inline-flex min-h-11 items-center rounded-md px-1 text-sm font-semibold tracking-tight"
            >
              [BRAND]
            </Link>
            <div className="hidden md:block">
              <PublicNav label="Main" />
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            {session ? (
              <Button asChild className="h-11">
                <Link to={session.onboardingCompleted ? '/app' : '/onboarding'}>Open app</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" className="h-11">
                  <Link to="/login">Sign in</Link>
                </Button>
                <Button asChild className="h-11">
                  <Link to="/signup">Start free</Link>
                </Button>
              </>
            )}
          </div>
        </div>
        <div className="mx-auto w-full max-w-6xl px-4 pb-2 md:hidden">
          <PublicNav label="Main" />
        </div>
      </header>
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            [BRAND] demo. All data is fictional and no real user data is collected.
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-11 items-center underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  )
}
