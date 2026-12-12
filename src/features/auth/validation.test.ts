import { describe, expect, it } from 'vitest'
import {
  hasErrors,
  parseSafeRedirect,
  validateEmail,
  validateOptionalEmail,
  validatePassword,
  validateSignIn,
  validateSignUp,
  validateWorkspaceName,
} from './validation'

describe('validateEmail', () => {
  it('accepts a normal address', () => {
    expect(validateEmail('demo@example.com')).toBeNull()
  })

  it('rejects empty, malformed and overlong addresses', () => {
    expect(validateEmail('')).toBe('Enter your email address.')
    expect(validateEmail('demo@example')).not.toBeNull()
    expect(validateEmail('demo example.com')).not.toBeNull()
    expect(validateEmail(`${'a'.repeat(250)}@example.com`)).not.toBeNull()
  })
})

describe('validatePassword', () => {
  it('requires 8 characters with a letter and a number', () => {
    expect(validatePassword('demo1234')).toBeNull()
    expect(validatePassword('')).toBe('Enter a password.')
    expect(validatePassword('short1')).toBe('Use at least 8 characters.')
    expect(validatePassword('12345678')).toBe('Include at least one letter.')
    expect(validatePassword('abcdefgh')).toBe('Include at least one number.')
  })
})

describe('validateOptionalEmail', () => {
  it('allows an empty value', () => {
    expect(validateOptionalEmail('   ')).toBeNull()
  })

  it('validates a non-empty value', () => {
    expect(validateOptionalEmail('nameless')).not.toBeNull()
    expect(validateOptionalEmail('teammate@example.com')).toBeNull()
  })
})

describe('validateWorkspaceName', () => {
  it('trims and enforces the length limits', () => {
    expect(validateWorkspaceName('Acme')).toBeNull()
    expect(validateWorkspaceName('  ')).toBe('Enter a workspace name.')
    expect(validateWorkspaceName('A')).toBe('Use at least 2 characters.')
    expect(validateWorkspaceName('a'.repeat(61))).toBe('Use 60 characters or fewer.')
  })
})

describe('form validators', () => {
  it('collects every sign-up error at once', () => {
    const errors = validateSignUp({ name: '', email: 'nope', password: 'short' })

    expect(Object.keys(errors).sort()).toEqual(['email', 'name', 'password'])
    expect(hasErrors(errors)).toBe(true)
  })

  it('accepts a complete sign-up form', () => {
    const errors = validateSignUp({
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'demo1234',
    })

    expect(errors).toEqual({})
    expect(hasErrors(errors)).toBe(false)
  })

  it('only checks that the sign-in password is present', () => {
    const errors = validateSignIn({ email: 'demo@example.com', password: '' })

    expect(errors.password).toBe('Enter your password.')
    expect(errors.email).toBeUndefined()
  })
})

describe('parseSafeRedirect', () => {
  it('accepts same-site paths', () => {
    expect(parseSafeRedirect('/app/events?page=2')).toBe('/app/events?page=2')
  })

  it('rejects missing values, protocol-relative and absolute URLs', () => {
    expect(parseSafeRedirect(null)).toBeNull()
    expect(parseSafeRedirect('')).toBeNull()
    expect(parseSafeRedirect('//example.com')).toBeNull()
    expect(parseSafeRedirect('/\\example.com')).toBeNull()
    expect(parseSafeRedirect('https://example.com')).toBeNull()
  })
})
