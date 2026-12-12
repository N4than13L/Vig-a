import { createContext } from 'react'
import type { IsoDateTime } from '@/types'

/** Why a demo user signed up. Stored in the simulated session only. */
export type UseCase = 'product' | 'marketing' | 'content' | 'other'

export type AuthUser = {
  id: string
  name: string
  email: string
}

/**
 * Simulated session. It lives in localStorage and never touches a server.
 * A real product would replace this with an httpOnly cookie session.
 */
export type AuthSession = {
  user: AuthUser
  workspaceName: string
  useCase: UseCase | null
  /** Teammate invited during onboarding. Simulated: no email is sent. */
  inviteEmail: string | null
  onboardingCompleted: boolean
  signedInAt: IsoDateTime
}

export type SignInInput = {
  email: string
  password: string
}

export type SignUpInput = {
  name: string
  email: string
  password: string
}

export type OnboardingInput = {
  workspaceName: string
  useCase: UseCase
  inviteEmail: string | null
}

export type AuthContextValue = {
  session: AuthSession | null
  signIn: (input: SignInInput) => Promise<void>
  signUp: (input: SignUpInput) => Promise<void>
  signOut: () => void
  completeOnboarding: (input: OnboardingInput) => void
}

export const AUTH_STORAGE_KEY = 'demo-auth-session'

/**
 * The only pre-existing account. Credentials are intentionally obvious and
 * fictional; they are rendered on the sign-in page.
 */
export const DEMO_ACCOUNT = {
  email: 'demo@example.com',
  password: 'demo1234',
  name: 'Demo User',
} as const

export const AuthContext = createContext<AuthContextValue | null>(null)
