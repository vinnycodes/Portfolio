import type { CaseStudySection, PortfolioContent } from '@/types/content';

/** Placeholder case-study sections, as in the design, until each is written. */
const draftCaseStudy: readonly CaseStudySection[] = [
  {
    type: 'narrative',
    heading: 'Overview',
    body: [
      'Add a short summary of the project, the team and what success looked like.',
    ],
  },
  {
    type: 'narrative',
    heading: 'The problem',
    body: ['Describe what was broken or missing, and who it affected.'],
  },
  {
    type: 'narrative',
    heading: 'Approach',
    body: ['Walk through the decisions you made and why.'],
  },
  {
    type: 'narrative',
    heading: 'Outcome',
    body: ['Add results, numbers and what you would do next.'],
  },
];

/** Placeholder book notes, as in the design, until each is written. */
const draftBookNotes = {
  status: 'mock',
  note: 'What it is about, in a sentence.',
  why: 'Add what drew you to it and where you were in life.',
  lessons: ['First lesson', 'Second lesson', 'Third lesson'],
  applying: 'Add one concrete thing you changed.',
} as const;

export const mockPortfolioContent = {
  site: {
    status: 'mock',
    reviewNote: 'Confirm public positioning and social links.',
    name: 'Vinny Nyamu',
    brand: { prefix: 'Vinny', accent: 'Builds', emoji: '🧑🏿‍💻' },
    title: 'Vinny Nyamu · Portfolio',
    description:
      'Selected work, experiments, and the ideas shaping what comes next.',
    location: 'Los Angeles, CA',
    timeZone: 'America/Los_Angeles',
    email: 'vincenyamu@gmail.com',
    navigation: [
      { id: 'home', label: 'Home', href: '#home', shortcut: 'h' },
      { id: 'work', label: 'Work', href: '#work', shortcut: 'w' },
      { id: 'play', label: 'Play', href: '#play', shortcut: 'p' },
      { id: 'about', label: 'About', href: '#about', shortcut: 'a' },
      { id: 'contact', label: 'Contact', href: '#contact', shortcut: 'c' },
    ],
    contactHeadline: {
      before: 'Let’s',
      words: ['build', 'create', 'design', 'make'],
      after: 'something great together.',
    },
    socialLinks: [
      {
        label: 'LinkedIn',
        platform: 'linkedin',
        href: 'https://www.linkedin.com/in/vincentnyamu/',
        external: true,
      },
      {
        label: 'GitHub',
        platform: 'github',
        href: 'https://github.com/vinnycodes',
        external: true,
      },
    ],
  },
  profile: {
    status: 'mock',
    reviewNote: 'Rewrite and approve the final narrative before launch.',
    headline: {
      before: 'I’m Vinny Nyamu, a',
      words: [
        'software engineer',
        'night-owl coder',
        'self-hosting nerd',
        'builder',
      ],
      after: 'lost in the art of building.',
    },
    introduction:
      'I build things that live on the internet. I started at a web agency and I’m now looking for my next opportunity.',
    story: [
      'I realized this was the work for me after coding the night away, again and again. I started at a web agency, shipping client sites on real deadlines. These days I’m deep in React and TypeScript, and I run my own server. Yes, I once locked myself out with the wrong SSH key.',
    ],
    portrait: {
      src: '/images/about/portrait.webp',
      alt: 'Engraved portrait of Vinny smiling in a navy polo',
      width: 900,
      height: 900,
    },
  },
  about: {
    title: 'Story',
    intro:
      'I’m a software engineer who cares about what people see and touch in the browser.',
  },
  work: {
    title: 'Work',
    intro: 'Selected projects. Each one gets its own case study.',
  },
  projects: [
    {
      status: 'mock',
      reviewNote: 'Add verified dates, scope, outcomes, and screenshots.',
      presentation: 'case-study',
      slug: 'meltwater',
      transition: 'curtain',
      title: 'Meltwater',
      tagline: 'Global marketing software implementation',
      summary:
        'I led software implementation for the global marketing team. Add the outcome and numbers here.',
      meta: [
        { label: 'Years', value: 'Add dates' },
        { label: 'Role', value: 'Software implementation lead' },
        { label: 'Scope', value: 'Add scope' },
      ],
      images: [],
      caseStudy: draftCaseStudy,
    },
    {
      status: 'mock',
      reviewNote: 'Replace with screenshots of the v3 site once it ships.',
      presentation: 'case-study',
      slug: 'vinnybuilds',
      transition: 'circle',
      title: 'VinnyBuilds',
      tagline: 'My personal site',
      summary:
        'My personal site, with easter eggs, my old portfolio and the things that inspire me.',
      meta: [
        { label: 'Years', value: 'Ongoing' },
        { label: 'Role', value: 'Designer and developer' },
        { label: 'Scope', value: 'Everything' },
      ],
      images: [
        {
          src: '/images/work/vinnybuilds.jpg',
          alt: 'VinnyBuilds site screenshot',
          width: 1280,
          height: 800,
          focalPoint: 'top',
        },
        {
          src: '/images/work/vinnybuilds.jpg',
          alt: 'VinnyBuilds site screenshot',
          width: 1280,
          height: 800,
          focalPoint: 'center',
        },
        {
          src: '/images/work/vinnybuilds.jpg',
          alt: 'VinnyBuilds site screenshot',
          width: 1280,
          height: 800,
          focalPoint: 'bottom',
        },
      ],
      caseStudy: draftCaseStudy,
    },
    {
      status: 'mock',
      reviewNote: 'Stand-in until a third project is chosen.',
      presentation: 'case-study',
      slug: 'placeholder-project',
      title: 'Placeholder project',
      tagline: 'Stand-in for a third project',
      summary: 'Replace with your third project and its screenshots.',
      meta: [
        { label: 'Years', value: '2026' },
        { label: 'Role', value: 'Frontend Engineer' },
        { label: 'Scope', value: 'UI build' },
      ],
      images: [
        {
          src: '/images/work/northwind.jpg',
          alt: 'Placeholder project screenshot',
          width: 1280,
          height: 800,
          focalPoint: 'top',
        },
        {
          src: '/images/work/northwind.jpg',
          alt: 'Placeholder project screenshot',
          width: 1280,
          height: 800,
          focalPoint: 'center',
        },
        {
          src: '/images/work/northwind.jpg',
          alt: 'Placeholder project screenshot',
          width: 1280,
          height: 800,
          focalPoint: 'bottom',
        },
      ],
      caseStudy: draftCaseStudy,
    },
  ],
  play: {
    title: 'Play',
    intro: 'What I’m building on nights and weekends.',
  },
  sideProjects: [
    {
      status: 'mock',
      title: 'P2P',
      slug: 'peer-to-peer',
      transition: 'cube',
      caseStudy: draftCaseStudy,
      summary: 'Browser-to-browser connections with no server in the middle.',
      state: 'In progress',
      tags: ['WebRTC', 'TypeScript'],
      scene: 'peer-to-peer',
    },
    {
      status: 'mock',
      title: 'RAG',
      slug: 'grounded-retrieval',
      transition: 'stack',
      caseStudy: draftCaseStudy,
      summary:
        'Ask questions of my own notes and writing, with answers grounded in the source.',
      state: 'In progress',
      tags: ['Embeddings', 'Retrieval'],
      scene: 'retrieval',
    },
  ],
  featuredSideProject: {
    title: 'How this site is built',
    state: 'Ongoing',
    prompt: 'Tap a piece to see what it does.',
    scene: 'pipeline',
    notes: [
      {
        label: 'GitHub cron jobs',
        note: 'Scheduled GitHub Actions refresh data on a timer, like repos and activity.',
      },
      {
        label: 'Webhooks',
        note: 'Webhooks tell the site when something changes, so it updates without a manual deploy.',
      },
      {
        label: 'Monorepo',
        note: 'One repository holds the site and shared packages, so changes stay in sync.',
      },
      {
        label: 'Vercel',
        note: 'Vercel builds and deploys every push, with previews for each branch.',
      },
      {
        label: 'Linear',
        note: 'Linear issues connect to commits and deploys, so work is tracked end to end.',
      },
    ],
  },
  experience: [
    {
      status: 'mock',
      reviewNote: 'Confirm dates and final title.',
      title: 'Meltwater',
      subtitle: 'Software implementation lead, Global Marketing',
      period: 'Add dates',
    },
    {
      status: 'mock',
      title: 'Previous company',
      subtitle: 'Your title',
      period: 'Add dates',
    },
    {
      status: 'mock',
      title: 'Web agency',
      subtitle: 'Frontend Developer',
      period: 'Add dates',
    },
    {
      status: 'mock',
      title: 'Earlier role',
      subtitle: 'Your title',
      period: 'Add dates',
    },
    {
      status: 'mock',
      title: 'First role',
      subtitle: 'Your title',
      period: 'Add dates',
    },
  ],
  awards: [
    {
      status: 'mock',
      title: 'Award or recognition',
      subtitle: 'Organization',
      period: 'Year',
    },
    {
      status: 'mock',
      title: 'Certification or talk',
      subtitle: 'Organization',
      period: 'Year',
    },
  ],
  reading: [
    {
      ...draftBookNotes,
      slug: 'atomic-habits',
      title: 'Atomic Habits',
      author: 'James Clear',
      href: 'https://jamesclear.com/atomic-habits',
    },
    {
      ...draftBookNotes,
      slug: 'why-should-white-guys-have-all-the-fun',
      title: 'Why Should White Guys Have All the Fun?',
    },
    {
      ...draftBookNotes,
      slug: 'save-nothing-for-the-next-life',
      title: 'Save Nothing for the Next Life',
    },
  ],
  inspiration: [
    {
      status: 'mock',
      heading: 'Design that inspires me',
      items: [
        {
          label: 'Walker Warner Architects',
          href: 'https://walkerwarner.com/',
          external: true,
        },
        { label: 'Sang Han', href: 'http://sanghan.co/', external: true },
      ],
    },
    {
      status: 'mock',
      heading: 'Developers I follow',
      items: [
        { label: 'Theo Brown', href: 'https://t3.gg/links', external: true },
        {
          label: 'Brittany Chiang',
          href: 'https://brittanychiang.com/',
          external: true,
        },
        {
          label: 'Julia Codes',
          href: 'https://www.juliacodes.com/',
          external: true,
        },
      ],
    },
  ],
  faq: {
    eyebrow: 'Infinite FAQ',
    title: 'Ask about Vinny',
    intro:
      'Pick a question or ask your own. Every answer suggests the next one.',
    greeting: 'Hi, I can answer questions about Vinny’s work and background.',
    fallback:
      'I don’t have an answer for that yet. Use the contact links to ask Vinny directly.',
    entries: [
      {
        status: 'mock',
        reviewNote: 'Replace with an approved answer.',
        question: 'What have you built at Meltwater?',
        answer:
          'Vinny recently led software implementation on Meltwater’s global marketing team.',
      },
      {
        status: 'mock',
        question: 'What kind of work are you looking for?',
        answer:
          'Thoughtful digital work where product clarity and interaction quality matter.',
      },
      {
        status: 'mock',
        reviewNote: 'Replace with an approved answer.',
        question: 'What are you building on the side?',
        answer:
          'Browser-to-browser connections with no server in the middle, and a RAG experiment that answers questions from his own notes.',
      },
      {
        status: 'mock',
        reviewNote: 'Replace with an approved answer.',
        question: 'How is this site built?',
        answer:
          'A monorepo deployed on Vercel, refreshed by scheduled GitHub Actions and webhooks, with work tracked in Linear.',
      },
    ],
  },
} as const satisfies PortfolioContent;
