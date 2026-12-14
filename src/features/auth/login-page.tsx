import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { DEMO_ACCOUNT } from '@/features/auth/auth-context'
import { AuthLayout } from '@/features/auth/auth-layout'
import { FormField } from '@/features/auth/form-field'
import {
  hasErrors,
  parseSafeRedirect,
  validateSignIn,
  type FieldErrors,
  type SignInValues,
} from '@/features/auth/validation'
import { useAuth } from '@/hooks/use-auth'

export function LoginPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const nextPath = parseSafeRedirect(searchParams.get('next'))

  const [values, setValues] = useState<SignInValues>({
    email: DEMO_ACCOUNT.email,
    password: DEMO_ACCOUNT.password,
  })
  const [errors, setErrors] = useState<FieldErrors<SignInValues>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  function updateField(field: keyof SignInValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validateSignIn(values)
    setErrors(nextErrors)
    setFormError(null)
    if (hasErrors(nextErrors)) return

    setSubmitting(true)
    try {
      await signIn(values)
      navigate(nextPath ?? '/app', { replace: true })
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Could not sign in. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDemoSignIn() {
    setErrors({})
    setFormError(null)
    setSubmitting(true)
    try {
      await signIn(DEMO_ACCOUNT)
      navigate(nextPath ?? '/app', { replace: true })
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Could not sign in. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout title="Sign in" description="Sign in to your Vigía demo workspace, or use the demo account below.">
      <form noValidate aria-busy={submitting} onSubmit={handleSubmit} className="space-y-4">
        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(value) => updateField('email', value)}
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          error={errors.password}
          onChange={(value) => updateField('password', value)}
        />
        {formError && (
          <p
            role="alert"
            className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
          >
            {formError}
          </p>
        )}
        <Button type="submit" className="h-11 w-full" disabled={submitting}>
          {submitting ? 'Signing inâ€¦' : 'Sign in'}
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground">or</span>
        <Separator className="flex-1" />
      </div>

      <Button
        type="button"
        variant="outline"
        className="h-11 w-full"
        disabled={submitting}
        onClick={handleDemoSignIn}
      >
        Continue with the demo account
      </Button>

      <div className="mt-5 rounded-lg border border-dashed p-3 text-xs text-muted-foreground">
        <p className="font-medium text-foreground">Demo account</p>
        <p className="mt-1">
          {DEMO_ACCOUNT.email} / {DEMO_ACCOUNT.password}
        </p>
        <p className="mt-1">
          Any other email with a password of 8+ characters also works; it starts the onboarding.
        </p>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        New here?{' '}
        <Link to="/signup" className="font-medium text-foreground underline underline-offset-4">
          Create a demo account
        </Link>
      </p>
    </AuthLayout>
  )
}
