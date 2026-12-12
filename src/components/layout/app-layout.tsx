import { Link, NavLink, Outlet } from 'react-router'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'
import { SkipToContent } from './skip-link'
import { ThemeToggle } from './theme-toggle'

type NavItem = {
  to: string
  label: string
  end?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { to: '/app', label: 'Overview', end: true },
  { to: '/app/events', label: 'Events' },
  { to: '/app/funnels', label: 'Funnels' },
  { to: '/app/retention', label: 'Retention' },
  { to: '/app/segments', label: 'Segments' },
  { to: '/app/settings', label: 'Settings' },
]

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return cn(
    'inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
    isActive && 'bg-muted text-foreground',
  )
}

function AppNav({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-1 md:flex-col md:gap-0.5">
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.end} className={navLinkClassName}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function AppLayout() {
  const { session, signOut } = useAuth()

  return (
    <div className="min-h-svh bg-background">
      <SkipToContent />
      <header className="border-b bg-background">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-2">
          <div className="flex min-w-0 items-center gap-3">
            {/* TODO(brand): replace with the project wordmark once defined. */}
            <Link
              to="/"
              className="inline-flex min-h-11 items-center rounded-md px-1 text-sm font-semibold tracking-tight"
            >
              [BRAND]
            </Link>
            <span className="hidden max-w-48 truncate rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground sm:inline">
              {session?.workspaceName || 'Demo workspace'}
            </span>
          </div>
          <div className="flex min-w-0 items-center gap-1 sm:gap-2">
            <div className="hidden min-w-0 text-right sm:block">
              <p className="truncate text-sm font-medium">{session?.user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{session?.user.email}</p>
            </div>
            <ThemeToggle />
            <Button type="button" variant="ghost" className="h-11" onClick={signOut}>
              Sign out
            </Button>
          </div>
        </div>
        <div className="mx-auto w-full max-w-6xl px-4 pb-2 md:hidden">
          <AppNav label="Demo sections" />
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-6xl gap-8 px-4">
        <aside className="hidden w-48 shrink-0 py-6 md:block">
          <AppNav label="Demo sections" />
        </aside>
        <main id="main-content" className="min-w-0 flex-1 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
