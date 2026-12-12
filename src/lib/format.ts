import type { Currency } from '@/types'

/**
 * Formats an amount stored in minor units (cents).
 * Whole amounts render without decimals: 2900 EUR -> "€29".
 */
export function formatCurrencyMinor(
  amountMinor: number,
  currency: Currency,
  locale = 'en-GB',
): string {
  const hasCents = amountMinor % 100 !== 0

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(amountMinor / 100)
}
