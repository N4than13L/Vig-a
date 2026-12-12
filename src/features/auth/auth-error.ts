export type AuthErrorCode = 'email_taken' | 'invalid_credentials'

/** Error returned by the simulated auth provider. */
export class AuthError extends Error {
  readonly code: AuthErrorCode

  constructor(code: AuthErrorCode, message: string) {
    super(message)
    this.name = 'AuthError'
    this.code = code
  }
}
