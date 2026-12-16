import { ArrowRight, BarChart3, Filter, Layers } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'
import { PlaceholderNote } from './placeholder-note'
import heroImage from '@/assets/images/hero.jpg'
import overviewImage from '@/assets/images/overview.jpg'
import funnelsImage from '@/assets/images/funnels.jpg'
import retentionImage from '@/assets/images/retention.jpg'

const LOGOS = [
  { short: 'NL', name: 'Northlane (sample)' },
  { short: 'PK', name: 'Peakwork (sample)' },
  { short: 'SV', name: 'Silverline (sample)' },
  { short: 'CR', name: 'Cresta (sample)' },
  { short: 'OM', name: 'Orbem (sample)' },
] as const

const FEATURES = [
  {
    icon: BarChart3,
    title: 'See adoption at a glance',
    description:
      'Track active teammates, sessions, and key workspace events in one overview. Spot drops before they become churn.',
    image: overviewImage,
    alt: 'Team reviewing product metrics and workspace activity on a dashboard',
  },
  {
    icon: Filter,
    title: 'Find where activation breaks',
    description:
      'Follow the path from sign-up to project creation to the first invite. See exactly which step loses people.',
    image: funnelsImage,
    alt: 'Team collaborating while analyzing an activation funnel',
  },
  {
    icon: Layers,
    title: 'Know who comes back',
    description:
      'Weekly cohorts show whether new teams return to collaborate after their first week.',
    image: retentionImage,
    alt: 'Colleagues discussing retention and returning-team trends',
  },
] as const

const TESTIMONIALS = [
  {
    quote:
      '“We finally saw where teams got stuck during onboarding. The activation funnel made the gap obvious.”',
    name: 'Sample name',
    role: 'Product lead, sample company',
  },
  {
    quote:
      '“The weekly cohorts helped us understand whether new workspaces were actually sticking around.”',
    name: 'Sample name',
    role: 'Head of growth, sample company',
  },
  {
    quote:
      '“Simple to read, easy to share with the team. Exactly the signals we needed.”',
    name: 'Sample name',
    role: 'Operations manager, sample company',
  },
] as const

function FeatureVisual({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="aspect-[4/3] w-full rounded-xl border bg-muted object-cover"
      loading="lazy"
    />
  )
}

export function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-14 pb-12 sm:pt-20 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Badge variant="outline">Vigía demo</Badge>
            <h1 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              See how teams adopt your collaboration product
            </h1>
            <p className="mt-4 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
              Vigía is a simulated analytics workspace for B2B team-collaboration tools. Understand
              activation, retention, and engagement with clear, ready-to-use reports.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild className="h-11">
                <Link to="/signup">
                  Start free demo
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-11">
                <Link to="/app">View live demo</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              No credit card. No real data. Sample account:{' '}
              <span className="font-medium text-foreground">demo@example.com</span>.
            </p>
          </div>
          <div>
            <img
              src={heroImage}
              alt="Team collaborating around a laptop in a modern workspace"
              className="aspect-[4/3] w-full rounded-xl border bg-muted object-cover shadow-sm"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* Logo strip */}
      <section aria-labelledby="trusted-heading" className="border-y bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-10">
          <h2
            id="trusted-heading"
            className="text-center text-xs font-medium tracking-wide text-muted-foreground uppercase"
          >
            Trusted by teams building better products (sample)
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-label="Sample customer logos">
            {LOGOS.map((logo) => (
              <li
                key={logo.short}
                className="flex h-16 items-center justify-center gap-3 rounded-lg border bg-background px-4"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-8 items-center justify-center rounded-md bg-muted text-xs font-semibold text-muted-foreground"
                >
                  {logo.short}
                </span>
                <span className="text-sm font-medium text-muted-foreground">{logo.name}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-center text-[11px] text-muted-foreground">
            [IMAGEN: replace sample logo placeholders with your own customer logos]
          </p>
        </div>
      </section>

      {/* Feature sections */}
      <section aria-labelledby="features-heading" className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Product overview</p>
          <h2 id="features-heading" className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-4xl">
            Everything you need to understand team adoption
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            From first sign-up to long-term retention, Vigía shows the signals that matter for a
            collaboration product. (Sample copy — replace with your own.)
          </p>
        </div>

        <div className="mt-14 space-y-16">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon
            const reverse = index % 2 === 1
            return (
              <div
                key={feature.title}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
              >
                <div className={reverse ? 'lg:order-2' : ''}>
                  <span className="inline-flex size-10 items-center justify-center rounded-lg bg-muted">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">{feature.title}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
                    {feature.description}
                  </p>
                  <Link
                    to="/features"
                    className="mt-5 inline-flex min-h-11 items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
                  >
                    Learn more
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
                <div className={reverse ? 'lg:order-1' : ''}>
                  <FeatureVisual src={feature.image} alt={feature.alt} />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Social proof / testimonials */}
      <section aria-labelledby="proof-heading" className="border-y bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Customer stories</p>
            <h2 id="proof-heading" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Built to answer real product questions
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Testimonials and names below are fictional placeholders. Replace with real quotes you
              have permission to use.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((item, index) => (
              <li key={index}>
                <Card className="h-full">
                  <CardHeader>
                    <CardDescription className="text-sm leading-6 text-foreground">
                      {item.quote}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3">
                      <div
                        aria-hidden="true"
                        className="flex size-10 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground"
                      >
                        {item.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.role}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-[10px] text-muted-foreground">[IMAGEN: optional customer photo/avatar]</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section aria-labelledby="cta-heading" className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-20">
        <div className="rounded-2xl border bg-muted/30 px-6 py-10 text-center sm:px-10">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Get started</p>
          <h2 id="cta-heading" className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-4xl">
            Ready to see how your teams use your product?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            Explore the Vigía demo with fictional data. When you’re ready, connect your own backend
            and make it yours.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild className="h-11">
              <Link to="/signup">Create a demo account</Link>
            </Button>
            <Button asChild variant="outline" className="h-11">
              <Link to="/pricing">View pricing</Link>
            </Button>
          </div>
          <div className="mt-6">
            <PlaceholderNote>
              This page uses sample copy, sample names, and image placeholders. Replace with your own
              licensed images, real testimonials, and verified numbers before publishing.
            </PlaceholderNote>
          </div>
        </div>
      </section>
    </>
  )
}
