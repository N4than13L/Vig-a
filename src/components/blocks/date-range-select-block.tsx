/**
 * DateRangeSelectBlock
 * Dependencies: react, @/components/ui/select, @/types (DateRangePreset)
 * Copy-paste: copy this file and the listed dependencies. Controlled component.
 */
import { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { DateRangePreset } from '@/types'

export type DateRangePresetValue = Exclude<DateRangePreset, 'custom'>

export type DateRangeSelectBlockProps = {
  value: DateRangePresetValue
  onChange: (value: DateRangePresetValue) => void
  label?: string
}

const OPTIONS: Array<{ value: DateRangePresetValue; label: string }> = [
  { value: 'last_7_days', label: 'Last 7 days' },
  { value: 'last_30_days', label: 'Last 30 days' },
  { value: 'last_90_days', label: 'Last 90 days' },
]

export function DateRangeSelectBlock({
  value,
  onChange,
  label = 'Date range',
}: DateRangeSelectBlockProps) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <Select value={value} onValueChange={(next) => onChange(next as DateRangePresetValue)}>
        <SelectTrigger className="h-11 w-[180px]" aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  )
}

/** Standalone demo with local state. */
export function DateRangeSelectBlockDemo() {
  const [value, setValue] = useState<DateRangePresetValue>('last_30_days')
  return <DateRangeSelectBlock value={value} onChange={setValue} />
}
