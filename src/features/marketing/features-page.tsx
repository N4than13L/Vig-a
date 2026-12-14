import { Check } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { PlaceholderNote } from './placeholder-note'

type Feature = {
  id: string
  title: string
  summary: string
  points: readonly string[]
  image: string
}

const FEATURES: readonly Feature[] = [
  {
    id: 'events',
    title: 'Event explorer',
    summary:
      'Browse product events like sign-ups, project creation, and invites with search and filters.',
    points: [
      'Search by event name, path or session',
      'Filter by event type and calendar day',
      'Every row shows device, country and source',
    ],
    image: '[IMAGEN: event explorer with filters and a results table]',
  },
  {
    id: 'funnels',
    title: 'Conversion funnels',
    summary:
      'See how teams move from sign-up to project creation to inviting a teammate.',
    points: [
      'Two or more ordered steps',
      'Conversion window in days',
      'Absolute and relative conversion rates',
    ],
    image: '[IMAGEN: funnel with step bars and conversion labels]',
  },
  {
    id: 'retention',
    title: 'Retention cohorts',
    summary:
      'Group teammates by signup week and track how many return to collaborate.',
    points: [
      'Weekly cohort grid',
      'Cohort size next to every row',
      'Colour-blind friendly table alternative',
    ],
    image: '[IMAGEN: retention heatmap with an accompanying table]',
  },
  {
    id: 'segments',
    title: 'Segments and people',
    summary:
      'Save audience definitions and inspect the fictional teammates that match them.',
    points: [
      'Dynamic and static segments',
      'Match all or any condition',
      'User table with roles and status',
    ],
    image: '[IMAGEN: segment builder and user list]',
  },
]

export function FeaturesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:py-20">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Features
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          The signals a collaboration product needs
        </h1>
        <p className="mt-4 text-base text-pretty text-muted-foreground">
          Vigía is a simulated analytics workspace for B2B team-collaboration tools. These screens read from the same seeded demo
          dataset through a typed API layer.
        </p>
      </header>

      <div className="mt-10">
        <PlaceholderNote>
          Feature names, descriptions and screenshots are samples. Replace them with your own product
          story before publishing.
        </PlaceholderNote>
      </div>

      <div className="mt-10 space-y-14">
        {FEATURES.map((feature, index) => (
          <section
            key={feature.id}
            aria-labelledby={`${feature.id}-heading`}
            className="grid gap-6 md:grid-cols-2 md:items-center md:gap-10"
          >
            <div className={index % 2 === 1 ? 'md:order-2' : undefined}>
              <h2
                id={`${feature.id}-heading`}
                className="text-2xl font-semibold tracking-tight"
              >
                {feature.title}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{feature.summary}</p>
              <ul className="mt-4 space-y-2">
                {feature.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className={`flex aspect-4/3 items-center justify-center rounded-xl border border-dashed bg-muted/40 p-6 text-center text-sm text-muted-foreground ${
                index % 2 === 1 ? 'md:order-1' : ''
              }`}
            >
              {feature.image}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-start gap-4 border-t pt-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">See it with data</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            The demo account opens the app straight away.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" className="h-11">
            <Link to="/pricing">View pricing</Link>
          </Button>
          <Button asChild className="h-11">
            <Link to="/app">Open the demo</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
