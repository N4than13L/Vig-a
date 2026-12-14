import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { DateRangePreset } from '@/types'

const OPTIONS: Array<{ value: Exclude<DateRangePreset, 'custom'>; label: string }> = [
  { value: 'last_7_days', label: 'Last 7 days' },
  { value: 'last_30_days', label: 'Last 30 days' },
  { value: 'last_90_days', label: 'Last 90 days' },
]

type DateRangeSelectProps = {
  value: Exclude<DateRangePreset, 'custom'>
  onChange: (value: Exclude<DateRangePreset, 'custom'>) => void
}

export function DateRangeSelect({ value, onChange }: DateRangeSelectProps) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-xs font-medium text-muted-foreground">Date range</span>
      <Select value={value} onValueChange={(next) => onChange(next as Exclude<DateRangePreset, 'custom'>)}>
        <SelectTrigger className="h-11 w-[180px]" aria-label="Date range">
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
