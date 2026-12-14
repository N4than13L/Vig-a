import type { UseCase } from './auth-context'

export type UseCaseOption = {
  value: UseCase
  label: string
  description: string
}

export const USE_CASE_OPTIONS: readonly UseCaseOption[] = [
  {
    value: 'product',
    label: 'Team collaboration',
    description: 'Track project creation, invites, and how teams work together.',
  },
  {
    value: 'marketing',
    label: 'Product adoption',
    description: 'Activation, feature usage, and upgrade signals.',
  },
  {
    value: 'content',
    label: 'Customer success',
    description: 'Onboarding progress and returning-team health.',
  },
  {
    value: 'other',
    label: 'Something else',
    description: 'Exploring the Vigía demo for another use case.',
  },
]
