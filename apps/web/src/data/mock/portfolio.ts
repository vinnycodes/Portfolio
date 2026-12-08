import type { PortfolioContent } from '@/types/content';

export const mockPortfolioContent = {
  site: {
    status: 'mock',
    reviewNote: 'Confirm public positioning and social links.',
    name: 'Vinny Nyamu',
    brand: { prefix: 'Vinny', accent: 'Codes', emoji: '🧑🏿‍💻' },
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
      {
        label: 'Twitter',
        platform: 'twitter',
        href: 'https://twitter.com/vinny_codes',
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
      'I started in an agency environment, learning how to turn ideas into dependable experiences on real deadlines.',
      'Today I care about the full journey: the problem, the system beneath it, and the details people ultimately see and feel.',
    ],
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
      caseStudy: [
        {
          type: 'narrative',
          heading: 'Overview',
          body: ['Reviewed project context and outcomes will be added here.'],
        },
      ],
    },
    {
      status: 'mock',
      reviewNote: 'Replace with screenshots of the v3 site once it ships.',
      presentation: 'case-study',
      slug: 'vinnycodes',
      title: 'VinnyCodes',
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
          src: '/images/work/vinnycodes.jpg',
          alt: 'VinnyCodes site screenshot',
          width: 1280,
          height: 800,
          focalPoint: 'top',
        },
        {
          src: '/images/work/vinnycodes.jpg',
          alt: 'VinnyCodes site screenshot',
          width: 1280,
          height: 800,
          focalPoint: 'center',
        },
        {
          src: '/images/work/vinnycodes.jpg',
          alt: 'VinnyCodes site screenshot',
          width: 1280,
          height: 800,
          focalPoint: 'bottom',
        },
      ],
      caseStudy: [
        {
          type: 'narrative',
          heading: 'Intent',
          body: [
            'The rebuild makes design decisions, accessibility requirements, and technical tradeoffs visible rather than treating the portfolio as a collection of screenshots.',
          ],
        },
      ],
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
      caseStudy: [],
    },
  ],
  sideProjects: [
    {
      status: 'mock',
      title: 'Peer-to-peer experiment',
      slug: 'peer-to-peer',
      summary:
        'An exploration of direct browser communication and resilient interaction.',
      state: 'In progress',
      tags: ['WebRTC', 'TypeScript'],
    },
    {
      status: 'mock',
      title: 'Grounded retrieval',
      slug: 'grounded-retrieval',
      summary:
        'An experiment in asking useful questions of a reviewed personal knowledge base.',
      state: 'In progress',
      tags: ['Retrieval', 'Content'],
    },
  ],
  experience: [
    {
      status: 'mock',
      reviewNote: 'Confirm dates and final title.',
      title: 'Meltwater',
      subtitle: 'Global Marketing',
      period: 'Dates pending',
    },
  ],
  awards: [],
  reading: [
    {
      status: 'mock',
      title: 'Atomic Habits',
      author: 'James Clear',
      href: 'https://jamesclear.com/atomic-habits',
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
      ],
    },
  ],
  faq: [
    {
      status: 'mock',
      question: 'What kind of work are you looking for?',
      answer:
        'Thoughtful digital work where product clarity and interaction quality matter.',
    },
    {
      status: 'mock',
      question: 'Why rebuild the portfolio?',
      answer:
        'To create a clearer narrative, document the decisions behind the work, and build a foundation that can grow deliberately.',
    },
  ],
} as const satisfies PortfolioContent;
