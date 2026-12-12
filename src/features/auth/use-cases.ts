import type { UseCase } from './auth-context'

export type UseCaseOption = {
  value: UseCase
  label: string
  description: string
}

export const USE_CASE_OPTIONS: readonly UseCaseOption[] = [
  {
    value: 'product',
    label: 'Product analytics',
    description: 'Funnels, retention and feature adoption.',
  },
  {
    value: 'marketing',
    label: 'Marketing analytics',
    description: 'Campaign attribution and landing-page conversion.',
  },
  {
    value: 'content',
    label: 'Content and editorial',
    description: 'Reading depth and returning readers.',
  },
  {
    value: 'other',
    label: 'Something else',
    description: 'Exploring the demo for another use case.',
  },
]
