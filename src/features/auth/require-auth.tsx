import type { ReactNode } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '@/hooks/use-auth'

function LoginRedirect() {
  const location = useLocation()
  const next = encodeURIComponent(`${location.pathname}${location.search}`)
  return <Navigate to={`/login?next=${next}`} replace />
}

/** Requires a signed-in user who finished onboarding. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { session } = useAuth()

  if (!session) return <LoginRedirect />
  if (!session.onboardingCompleted) return <Navigate to="/onboarding" replace />

  return <>{children}</>
}

/** Requires a signed-in user but allows an unfinished onboarding. */
export function RequireSession({ children }: { children: ReactNode }) {
  const { session } = useAuth()

  if (!session) return <LoginRedirect />

  return <>{children}</>
}

/**
 * Keeps signed-in visitors away from login, sign-up and onboarding.
 * The demo account and any finished onboarding land in the app.
 */
export function RedirectIfAuthenticated({ children }: { children: ReactNode }) {
  const { session } = useAuth()

  if (session?.onboardingCompleted) return <Navigate to="/app" replace />
  if (session) return <Navigate to="/onboarding" replace />

  return <>{children}</>
}

/* Route layouts used by the router, so guard logic never lives in the router file. */
export function RequireAuthLayout() {
  return (
    <RequireAuth>
      <Outlet />
    </RequireAuth>
  )
}

export function RequireSessionLayout() {
  return (
    <RequireSession>
      <Outlet />
    </RequireSession>
  )
}

export function GuestOnlyLayout() {
  return (
    <RedirectIfAuthenticated>
      <Outlet />
    </RedirectIfAuthenticated>
  )
}
