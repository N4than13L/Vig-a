import { Link } from 'react-router'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'

type FaqItem = {
  id: string
  question: string
  answer: string
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'data',
    question: 'Is any of the data real?',
    answer:
      'No. Names, emails, events and sessions are generated from a fixed seed and are completely fictional. Emails use the reserved example.com domain, and no real user data is collected.',
  },
  {
    id: 'backend',
    question: 'Do I need a backend to try the demo?',
    answer:
      'No. The demo reads from an in-memory dataset through a typed API layer in src/lib/api. Replace those functions with fetch calls when you connect your own backend; the screens keep the same contract.',
  },
  {
    id: 'auth',
    question: 'How does sign-in work?',
    answer:
      'Authentication is simulated. The demo account and any new account live in localStorage only. There is no server, no password storage and no email delivery. Connect a real auth provider before using this with actual people.',
  },
  {
    id: 'billing',
    question: 'Is billing real?',
    answer:
      'No. Plans, prices and the subscription screen are placeholders. Choosing a plan does not charge anything and no card details are requested.',
  },
  {
    id: 'branding',
    question: 'Can I change the name, colours and fonts?',
    answer:
      'Yes. The current palette and typography are neutral placeholders marked with TODO(brand). Replace the tokens in src/index.css and the [BRAND] wordmark with your own identity.',
  },
  {
    id: 'mobile',
    question: 'Does it work on mobile?',
    answer:
      'Yes. Layouts are mobile-first, navigation wraps on small screens and interactive targets are at least 44px tall. Test at 360, 768, 1024 and 1440px before publishing.',
  },
]

export function FaqPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:py-20">
      <header>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">FAQ</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Frequently asked questions
        </h1>
        <p className="mt-4 text-base text-pretty text-muted-foreground">
          Answers about the Vigía demo, its fictional data, and how to connect a real backend.
        </p>
      </header>

      <Accordion type="single" collapsible className="mt-8">
        {FAQ_ITEMS.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-10 rounded-xl border bg-muted/30 p-5">
        <h2 className="text-base font-semibold">Still have a question?</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          The support form is out of scope for this phase. Point people to your own contact channel
          here.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button asChild variant="outline" className="h-11">
            <Link to="/pricing">View pricing</Link>
          </Button>
          <Button asChild className="h-11">
            <Link to="/signup">Create a demo account</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
