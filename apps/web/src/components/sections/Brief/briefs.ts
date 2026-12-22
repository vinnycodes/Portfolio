import type { ComponentType } from 'react';

import { LiveShowArt, QuestionArt, WaitlistArt } from './BriefArt';

/**
 * Sample data for the Monday brief demo. The briefs and their numbers are
 * invented; the page says so under the demo. Kept in code, not Prismic,
 * because it is the demo's fixture.
 */

/** The five steps from bullet points to a keep-or-drop call. */
export const STEPS = [
  {
    name: 'Understand',
    text: 'Who is it for, and what would make it worth keeping?',
  },
  {
    name: 'Envision',
    text: 'A rough shape we can both point at, the same day.',
  },
  {
    name: 'Build',
    text: 'Designed and engineered from parts I can reuse on the next one.',
  },
  { name: 'Ship', text: 'Live and connected. Try the form.' },
  { name: 'Learn', text: 'Look at what people did, then keep it or drop it.' },
] as const;

/** What the address bar shows at each step; `{slug}` is the brief's. */
export const ADDRESSES = [
  'Notes',
  'Sketch',
  'localhost:3000',
  'demo / {slug}',
  'Results after one week, sample data',
] as const;

/** The services the live page reports to. */
export const SERVICES = ['Payments', 'CRM', 'Email', 'Warehouse'] as const;

export interface Brief {
  name: string;
  slug: string;
  /** The page's background, text, button and button text colors. */
  colors: readonly [string, string, string, string];
  /** Steven's four bullet points. */
  bullets: readonly string[];
  /** First questions, answered. */
  questions: readonly (readonly [string, string])[];
  heading: string;
  subheading: string;
  cta: string;
  facts: readonly string[];
  /** Component names shown on the "Build" step: picture, form, facts. */
  parts: readonly [string, string, string];
  /** What each service did when the form was sent, in SERVICES order. */
  events: readonly [string, string, string, string];
  success: string;
  art: ComponentType;
  result: {
    summary: string;
    funnel: readonly (readonly [string, number])[];
    keep: string;
    drop: string;
    /** The call the numbers point to. */
    call: 'keep' | 'drop';
  };
}

export const BRIEFS: readonly Brief[] = [
  {
    name: 'Live show tickets',
    slug: 'live-show',
    colors: ['#2a0f3d', '#fdeaf4', '#ffb347', '#2a0f3d'],
    bullets: [
      'One night in LA, 300 seats',
      'Email list gets first go, then everyone',
      'Take payment on the page',
      'Can it be up this week?',
    ],
    questions: [
      ['Who it’s for', 'People already on the email list, on their phones'],
      ['What changes', 'They go from hearing about it to holding a seat'],
      ['How we’d know', 'Seats paid for in the first hour'],
      ['Smallest version', 'One page, one price, one button'],
    ],
    heading: 'One night. Three hundred seats.',
    subheading: 'First access closes Thursday at noon.',
    cta: 'Reserve for $45',
    facts: ['Doors at 7 pm', 'Downtown Los Angeles', 'Two seats per person'],
    parts: ['EventPoster', 'CheckoutForm', 'ShowFacts'],
    events: [
      '$45.00 test payment authorised',
      'Contact tagged live-show',
      'Ticket email queued',
      'Purchase logged, email hashed',
    ],
    success: 'You’re in. Seat held in demo mode.',
    art: LiveShowArt,
    result: {
      summary: 'Most people who started checkout finished it.',
      funnel: [
        ['Visited', 2400],
        ['Started', 610],
        ['Paid', 300],
      ],
      keep: 'Turn the page into a template so the next show takes a day.',
      drop: 'Refund, close the page, and write down what we learned while it’s fresh.',
      call: 'keep',
    },
  },
  {
    name: 'Creator waitlist',
    slug: 'chapters',
    colors: ['#e6e2ff', '#1c1440', '#5a37ff', '#ffffff'],
    bullets: [
      'Tool that writes chapters for long videos',
      'Don’t build the tool yet',
      'Find out if creators want it',
      'Ask what they’d pay',
    ],
    questions: [
      ['Who it’s for', 'Creators posting an hour or more a week'],
      ['What changes', 'Nothing yet. We’re buying an answer'],
      ['How we’d know', 'One visitor in ten joins, and some name a price'],
      ['Smallest version', 'A page that shows the result, not the product'],
    ],
    heading: 'Chapters for your long videos, written for you.',
    subheading: 'Paste a link, get chapters people click.',
    cta: 'Join the waitlist',
    facts: [
      'Works with any link',
      'Edit before you publish',
      'Early access first',
    ],
    parts: ['ChapterPreview', 'WaitlistForm', 'Promises'],
    events: [
      'Skipped, nothing to charge',
      'Lead created, source tagged',
      'Welcome email queued',
      'Signup logged, email hashed',
    ],
    success: 'You’re on the list, in demo mode.',
    art: WaitlistArt,
    result: {
      summary: 'Plenty of curiosity, and few people willing to pay.',
      funnel: [
        ['Visited', 1800],
        ['Joined', 234],
        ['Named a price', 19],
      ],
      keep: 'Call the 19 who named a price before writing any more code.',
      drop: 'Email the list, say so plainly, and move to the next idea.',
      call: 'drop',
    },
  },
  {
    name: 'Daily question',
    slug: 'one-question',
    colors: ['#ff7a59', '#2b0d08', '#2b0d08', '#fff1ea'],
    bullets: [
      'One question a day for listeners',
      'Has to feel good on a phone',
      'Show them how others answered',
      'Drop it if they don’t come back',
    ],
    questions: [
      ['Who it’s for', 'Listeners with two minutes and a phone'],
      ['What changes', 'Listening becomes something they take part in'],
      ['How we’d know', 'A third of them return the next day'],
      ['Smallest version', 'Seven questions, written in advance'],
    ],
    heading: 'What did you change your mind about this week?',
    subheading: 'Answer by email. See everyone else’s tomorrow.',
    cta: 'Send it to me',
    facts: ['One question a day', 'Two minutes', 'Answers stay anonymous'],
    parts: ['QuestionCard', 'AnswerForm', 'HowItWorks'],
    events: [
      'Skipped, nothing to charge',
      'Contact tagged daily-question',
      'First question queued',
      'Answer logged, email hashed',
    ],
    success: 'Tomorrow’s question is on its way, in demo mode.',
    art: QuestionArt,
    result: {
      summary: 'People liked it once. Few came back.',
      funnel: [
        ['Day one', 900],
        ['Day two', 190],
        ['Day seven', 41],
      ],
      keep: 'Try one change, the reminder time, and give it another week.',
      drop: 'That was the rule we set on Monday. Archive it and take the next brief.',
      call: 'drop',
    },
  },
];
