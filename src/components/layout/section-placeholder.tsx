import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

type SectionPlaceholderProps = {
  title: string
  description: string
}

/**
 * Neutral placeholder for routes that are scaffolded in phase 1 but implemented
 * in a later phase. It keeps the navigation usable without faking a feature.
 */
export function SectionPlaceholder({ title, description }: SectionPlaceholderProps) {
  return (
    <section aria-labelledby="section-title" className="space-y-4">
      <div>
        <h1 id="section-title" className="text-xl font-semibold tracking-tight">
          {title}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Not implemented yet</CardTitle>
          <CardDescription>
            This screen is part of the project roadmap. The layout, routing and theme are ready for
            it.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <p className="rounded-lg border border-dashed px-4 py-8 text-center">
            [PLACEHOLDER: content for this section]
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
