import { Filter, Layers, LayoutDashboard, Users } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PlaceholderNote } from './placeholder-note'

const HIGHLIGHTS = [
  {
    icon: LayoutDashboard,
    title: 'Overview and metrics',
    description:
      'Daily, weekly and monthly active users, event volume and percentage change in one summary.',
  },
  {
    icon: Filter,
    title: 'Funnels',
    description:
      'Measure how many people move from one step to the next, with a configurable conversion window.',
  },
  {
    icon: Layers,
    title: 'Retention cohorts',
    description:
      'Group users by the week they signed up and see how many come back over time.',
  },
  {
    icon: Users,
    title: 'Segments and users',
    description:
      'Save audience definitions and inspect the fictional people behind the numbers.',
  },
]

export function HomePage() {
  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-4 pt-14 pb-12 sm:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Badge variant="outline">Demo starter</Badge>
            <h1 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              Understand what people do inside your product
            </h1>
            <p className="mt-4 max-w-xl text-base text-pretty text-muted-foreground">
              A placeholder headline and introduction. Explore funnels, retention cohorts and
              segments using fictional, seeded data. No backend and no real user data.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild className="h-11">
                <Link to="/app">Open the demo</Link>
              </Button>
              <Button asChild variant="outline" className="h-11">
                <Link to="/features">Explore features</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Sign in with <span className="font-medium text-foreground">demo@example.com</span> and
              a password of 8+ characters, or create a demo account.
            </p>
          </div>
          <div
            aria-label="Dashboard preview placeholder"
            className="flex aspect-4/3 items-center justify-center rounded-xl border border-dashed bg-muted/40 p-6 text-center text-sm text-muted-foreground"
          >
            [IMAGEN: dashboard preview — replace with a product screenshot or illustration]
          </div>
        </div>
      </section>

      <section aria-labelledby="social-proof-heading" className="border-y bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-10">
          <h2 id="social-proof-heading" className="text-xs font-medium tracking-wide uppercase">
            Sample social proof
          </h2>
          <PlaceholderNote>
            Replace these blocks with customer logos, quotes or numbers you can prove. Nothing here
            is real.
          </PlaceholderNote>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {['[LOGO 1]', '[LOGO 2]', '[LOGO 3]', '[LOGO 4]'].map((label) => (
              <li
                key={label}
                className="flex h-16 items-center justify-center rounded-lg border border-dashed text-xs text-muted-foreground"
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="highlights-heading" className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="highlights-heading" className="text-2xl font-semibold tracking-tight">
              What is included
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Four connected screens, each with loading, empty and error states.
            </p>
          </div>
          <Link
            to="/features"
            className="inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
          >
            See all features
          </Link>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Card className="h-full">
                <CardHeader>
                  <span className="mb-1 inline-flex size-9 items-center justify-center rounded-lg bg-muted">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cta-heading" className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-4 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="cta-heading" className="text-2xl font-semibold tracking-tight">
              Try the demo end to end
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Sign in, finish the simulated onboarding and browse the app. No payment, no email.
            </p>
          </div>
          <Button asChild className="h-11">
            <Link to="/signup">Create a demo account</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
