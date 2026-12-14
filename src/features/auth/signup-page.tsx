import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { AuthLayout } from '@/features/auth/auth-layout'
import { FormField } from '@/features/auth/form-field'
import {
  hasErrors,
  validateSignUp,
  type FieldErrors,
  type SignUpValues,
} from '@/features/auth/validation'
import { useAuth } from '@/hooks/use-auth'

const EMPTY_VALUES: SignUpValues = { name: '', email: '', password: '' }

export function SignUpPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const [values, setValues] = useState<SignUpValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<FieldErrors<SignUpValues>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  function updateField(field: keyof SignUpValues, value: string) {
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

    const nextErrors = validateSignUp(values)
    setErrors(nextErrors)
    setFormError(null)
    if (hasErrors(nextErrors)) return

    setSubmitting(true)
    try {
      await signUp(values)
      navigate('/onboarding', { replace: true })
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Could not create the account. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create your Vigía demo account"
      description="No email is sent and nothing leaves this browser."
    >
      <form noValidate aria-busy={submitting} onSubmit={handleSubmit} className="space-y-4">
        <FormField
          id="name"
          label="Full name"
          autoComplete="name"
          value={values.name}
          error={errors.name}
          onChange={(value) => updateField('name', value)}
        />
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
          autoComplete="new-password"
          value={values.password}
          error={errors.password}
          hint="At least 8 characters, including a letter and a number."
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
          {submitting ? 'Creating accountâ€¦' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-foreground underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
