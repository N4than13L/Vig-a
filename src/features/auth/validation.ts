export type FieldErrors<T extends object> = Partial<Record<keyof T, string>>

export type SignInValues = {
  email: string
  password: string
}

export type SignUpValues = {
  name: string
  email: string
  password: string
}

export type OnboardingValues = {
  workspaceName: string
  inviteEmail: string
}

/**
 * Pragmatic email check: one @, a dot in the domain and no spaces.
 * Server-side validation is still required in a real product.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateEmail(value: string): string | null {
  const email = value.trim()
  if (!email) return 'Enter your email address.'
  if (!EMAIL_PATTERN.test(email)) return 'Enter a valid email address, like name@example.com.'
  if (email.length > 254) return 'That email address is too long.'
  return null
}

export function validateOptionalEmail(value: string): string | null {
  if (!value.trim()) return null
  return validateEmail(value)
}

export function validatePassword(value: string): string | null {
  if (!value) return 'Enter a password.'
  if (value.length < 8) return 'Use at least 8 characters.'
  if (!/[A-Za-z]/.test(value)) return 'Include at least one letter.'
  if (!/\d/.test(value)) return 'Include at least one number.'
  return null
}

export function validateName(value: string, label = 'name'): string | null {
  const name = value.trim()
  if (!name) return `Enter your ${label}.`
  if (name.length < 2) return 'Use at least 2 characters.'
  if (name.length > 80) return 'Use 80 characters or fewer.'
  return null
}

export function validateWorkspaceName(value: string): string | null {
  const name = value.trim()
  if (!name) return 'Enter a workspace name.'
  if (name.length < 2) return 'Use at least 2 characters.'
  if (name.length > 60) return 'Use 60 characters or fewer.'
  return null
}

export function validateSignIn(values: SignInValues): FieldErrors<SignInValues> {
  const errors: FieldErrors<SignInValues> = {}

  const emailError = validateEmail(values.email)
  if (emailError) errors.email = emailError

  if (!values.password) errors.password = 'Enter your password.'

  return errors
}

export function validateSignUp(values: SignUpValues): FieldErrors<SignUpValues> {
  const errors: FieldErrors<SignUpValues> = {}

  const nameError = validateName(values.name)
  if (nameError) errors.name = nameError

  const emailError = validateEmail(values.email)
  if (emailError) errors.email = emailError

  const passwordError = validatePassword(values.password)
  if (passwordError) errors.password = passwordError

  return errors
}

export function hasErrors(errors: object): boolean {
  return Object.keys(errors).length > 0
}

/**
 * Only same-site paths are accepted, so `?next=` cannot be used as an open
 * redirect. Returns null when the value is missing or unsafe.
 */
export function parseSafeRedirect(value: string | null): string | null {
  if (!value) return null
  // `//host` is protocol-relative and `/\host` is normalised to it by browsers.
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) return null
  return value
}
