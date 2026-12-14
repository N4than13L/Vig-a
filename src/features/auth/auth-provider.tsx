import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { toIsoDateTime } from '@/lib/date'
import { AuthError } from './auth-error'
import {
  AUTH_STORAGE_KEY,
  AuthContext,
  DEMO_ACCOUNT,
  type AuthSession,
  type OnboardingInput,
  type SignInInput,
  type SignUpInput,
} from './auth-context'

const SIMULATED_LATENCY_MS = 450

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isAuthSession(value: unknown): value is AuthSession {
  if (!isRecord(value) || !isRecord(value.user)) return false

  return (
    typeof value.user.name === 'string' &&
    typeof value.user.email === 'string' &&
    typeof value.workspaceName === 'string' &&
    (typeof value.inviteEmail === 'string' || value.inviteEmail === null) &&
    typeof value.onboardingCompleted === 'boolean'
  )
}

function readStoredSession(): AuthSession | null {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    return isAuthSession(parsed) ? parsed : null
  } catch {
    // Corrupted or blocked storage: start signed out.
    return null
  }
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

/** Turns "avery.quinn@example.com" into "Avery Quinn" for the demo session. */
function nameFromEmail(email: string): string {
  const localPart = email.split('@')[0] ?? ''
  const words = localPart.split(/[._-]+/).filter(Boolean)
  const name = words.map(capitalize).join(' ')
  return name || 'Demo User'
}

function buildUser(name: string, email: string) {
  const handle = email.replace(/[^a-z0-9]/gi, '').slice(0, 12)
  return { id: `usr_${handle}`, name, email }
}

/**
 * Simulated authentication. It accepts any valid email with a valid password,
 * keeps the session in localStorage and never sends credentials anywhere.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(readStoredSession)

  useEffect(() => {
    try {
      if (session) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session))
      } else {
        window.localStorage.removeItem(AUTH_STORAGE_KEY)
      }
    } catch {
      // Persisting the demo session is optional.
    }
  }, [session])

  const signIn = useCallback(async ({ email, password }: SignInInput) => {
    await delay(SIMULATED_LATENCY_MS)

    const normalizedEmail = email.trim().toLowerCase()
    if (!normalizedEmail || password.length < 8) {
      throw new AuthError('invalid_credentials', 'Enter a valid email and a password of at least 8 characters.')
    }

    const isDemoAccount = normalizedEmail === DEMO_ACCOUNT.email

    setSession({
      user: buildUser(isDemoAccount ? DEMO_ACCOUNT.name : nameFromEmail(normalizedEmail), normalizedEmail),
      workspaceName: isDemoAccount ? 'Vigía demo workspace' : '',
      useCase: null,
      inviteEmail: null,
      // The demo account is already onboarded so the app can be explored in one click.
      onboardingCompleted: isDemoAccount,
      signedInAt: toIsoDateTime(new Date()),
    })
  }, [])

  const signUp = useCallback(async ({ name, email, password }: SignUpInput) => {
    await delay(SIMULATED_LATENCY_MS)

    const normalizedEmail = email.trim().toLowerCase()
    if (normalizedEmail === DEMO_ACCOUNT.email) {
      throw new AuthError('email_taken', 'That email already has a demo account. Sign in instead.')
    }
    if (password.length < 8) {
      throw new AuthError('invalid_credentials', 'Use a password of at least 8 characters.')
    }

    setSession({
      user: buildUser(name.trim(), normalizedEmail),
      workspaceName: '',
      useCase: null,
      inviteEmail: null,
      onboardingCompleted: false,
      signedInAt: toIsoDateTime(new Date()),
    })
  }, [])

  const signOut = useCallback(() => {
    setSession(null)
  }, [])

  const completeOnboarding = useCallback((input: OnboardingInput) => {
    setSession((current) =>
      current
        ? {
            ...current,
            workspaceName: input.workspaceName.trim(),
            useCase: input.useCase,
            inviteEmail: input.inviteEmail ? input.inviteEmail.trim().toLowerCase() : null,
            onboardingCompleted: true,
          }
        : current,
    )
  }, [])

  const value = useMemo(
    () => ({ session, signIn, signUp, signOut, completeOnboarding }),
    [session, signIn, signUp, signOut, completeOnboarding],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
