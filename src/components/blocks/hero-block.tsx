/**
 * HeroBlock
 * Dependencies: @/components/ui/badge, @/components/ui/button
 * Copy-paste: copy this file and the listed dependencies. All content comes via props.
 * The CTA renders as a button; wire `onPrimaryAction` / `onSecondaryAction` to navigation.
 */
import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export type HeroBlockProps = {
  eyebrow?: string
  title: string
  description: string
  primaryActionLabel: string
  onPrimaryAction?: () => void
  secondaryActionLabel?: string
  onSecondaryAction?: () => void
  note?: string
  /** Right-side visual (image, screenshot, illustration). */
  media?: ReactNode
}

export function HeroBlock({
  eyebrow,
  title,
  description,
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
  note,
  media,
}: HeroBlockProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          {eyebrow ? <Badge variant="outline">{eyebrow}</Badge> : null}
          <h1 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-xl text-base text-pretty text-muted-foreground">{description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button type="button" className="h-11" onClick={onPrimaryAction}>{primaryActionLabel}</Button>
            {secondaryActionLabel ? (
              <Button type="button" variant="outline" className="h-11" onClick={onSecondaryAction}>
                {secondaryActionLabel}
              </Button>
            ) : null}
          </div>
          {note ? <p className="mt-4 text-xs text-muted-foreground">{note}</p> : null}
        </div>
        <div className="flex aspect-4/3 items-center justify-center rounded-xl border border-dashed bg-muted/40 p-6 text-center text-sm text-muted-foreground">
          {media ?? '[IMAGEN: product screenshot or illustration]'}
        </div>
      </div>
    </section>
  )
}

/** Standalone demo with placeholder content. */
export function HeroBlockDemo() {
  return (
    <HeroBlock
      eyebrow="Demo starter"
      title="Understand what people do inside your product"
      description="Placeholder copy. Replace with your own value proposition."
      primaryActionLabel="Open the demo"
      secondaryActionLabel="Learn more"
      note="No real data. No backend."
    />
  )
}
