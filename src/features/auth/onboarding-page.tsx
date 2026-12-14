import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AuthLayout } from '@/features/auth/auth-layout'
import { FormField } from '@/features/auth/form-field'
import { USE_CASE_OPTIONS } from '@/features/auth/use-cases'
import type { UseCase } from '@/features/auth/auth-context'
import {
  validateOptionalEmail,
  validateWorkspaceName,
} from '@/features/auth/validation'
import { useAuth } from '@/hooks/use-auth'

const STEPS = [
  { id: 'workspace', title: 'Workspace' },
  { id: 'use-case', title: 'Use case' },
  { id: 'invite', title: 'Invite' },
] as const

type StepIndex = 0 | 1 | 2

export function OnboardingPage() {
  const { session, completeOnboarding } = useAuth()
  const navigate = useNavigate()

  const [step, setStep] = useState<StepIndex>(0)
  const [workspaceName, setWorkspaceName] = useState('')
  const [useCase, setUseCase] = useState<UseCase | null>(null)
  const [inviteEmail, setInviteEmail] = useState('')
  const [error, setError] = useState<string | null>(null)

  const currentStep = STEPS[step]

  if (!session) return null
  if (session.onboardingCompleted) return <Navigate to="/app" replace />

  function validateCurrentStep(): boolean {
    const nextError =
      step === 0
        ? validateWorkspaceName(workspaceName)
        : step === 1
          ? useCase
            ? null
            : 'Choose the option that fits best.'
          : validateOptionalEmail(inviteEmail)

    setError(nextError)
    return nextError === null
  }

  function goBack() {
    setError(null)
    setStep((current) => (current === 0 ? 0 : ((current - 1) as StepIndex)))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validateCurrentStep()) return

    if (step < 2) {
      setStep((current) => (current + 1) as StepIndex)
      return
    }

    if (!useCase) return
    completeOnboarding({
      workspaceName,
      useCase,
      inviteEmail: inviteEmail.trim() || null,
    })
    navigate('/app', { replace: true })
  }

  return (
    <AuthLayout
      title="Set up your team workspace"
      description="Three short steps. Everything is simulated and stored in this browser only."
    >
      <ol className="mb-6 flex gap-2" aria-label="Onboarding progress">
        {STEPS.map((item, index) => {
          const isCurrent = index === step
          return (
            <li
              key={item.id}
              aria-current={isCurrent ? 'step' : undefined}
              className="flex flex-1 flex-col gap-1"
            >
              <span
                className={
                  index <= step
                    ? 'h-1 rounded-full bg-primary'
                    : 'h-1 rounded-full bg-muted'
                }
              />
              <span
                className={
                  isCurrent
                    ? 'text-xs font-medium text-foreground'
                    : 'text-xs text-muted-foreground'
                }
              >
                {index + 1}. {item.title}
              </span>
            </li>
          )
        })}
      </ol>

      <form noValidate onSubmit={handleSubmit} className="space-y-5">
        <p className="text-xs text-muted-foreground">
          Step {step + 1} of {STEPS.length}
        </p>

        {currentStep.id === 'workspace' && (
          <FormField
            id="workspace-name"
            label="Workspace name"
            hint="You can rename it later in settings. Nothing is sent anywhere."
            value={workspaceName}
            error={error ?? undefined}
            onChange={(value) => {
              setWorkspaceName(value)
              setError(null)
            }}
          />
        )}

        {currentStep.id === 'use-case' && (
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">What do you want to track?</legend>
            {USE_CASE_OPTIONS.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors has-[:checked]:border-ring has-[:checked]:bg-muted has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50"
              >
                <input
                  type="radio"
                  name="use-case"
                  value={option.value}
                  checked={useCase === option.value}
                  className="mt-1 size-4 accent-primary"
                  onChange={() => {
                    setUseCase(option.value)
                    setError(null)
                  }}
                />
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">{option.label}</span>
                  <span className="text-xs text-muted-foreground">{option.description}</span>
                </span>
              </label>
            ))}
            {error && (
              <p role="alert" className="text-xs text-destructive">
                {error}
              </p>
            )}
          </fieldset>
        )}

        {currentStep.id === 'invite' && (
          <div className="space-y-1.5">
            <Label htmlFor="invite-email">Teammate email (optional)</Label>
            <Input
              id="invite-email"
              type="email"
              autoComplete="off"
              value={inviteEmail}
              className="h-11"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'invite-email-error' : 'invite-email-hint'}
              onChange={(event) => {
                setInviteEmail(event.target.value)
                setError(null)
              }}
            />
            {error ? (
              <p id="invite-email-error" className="text-xs text-destructive">
                {error}
              </p>
            ) : (
              <p id="invite-email-hint" className="text-xs text-muted-foreground">
                Simulated: no invitation email is sent.
              </p>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {step > 0 && (
            <Button type="button" variant="outline" className="h-11" onClick={goBack}>
              Back
            </Button>
          )}
          <Button type="submit" className="h-11 flex-1">
            {step === 2 ? 'Go to the dashboard' : 'Continue'}
          </Button>
        </div>

        {step === 2 && (
          <p className="text-xs text-muted-foreground">
            You can skip the invite: leave the field empty and continue.
          </p>
        )}
      </form>
    </AuthLayout>
  )
}
