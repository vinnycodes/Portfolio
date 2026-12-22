import type { FaqContent, SiteSettings } from '@/types/content';

/**
 * Site-wide settings, kept in code rather than Prismic: name and brand,
 * contact details, footer heading and social links. Only the contact
 * button's text comes from Prismic (the Globals document).
 */
export const SITE: SiteSettings = {
  status: 'verified',
  name: 'Vinny Nyamu',
  brand: {
    prefix: 'Vinny',
    accent: 'Builds',
    emoji: '🧑🏿‍💻',
    suffix: 'for FlightStory',
  },
  title: 'Vinny Nyamu · Portfolio',
  description:
    'Selected work, experiments, and the ideas shaping what comes next.',
  location: 'Los Angeles, CA',
  timeZone: 'America/Los_Angeles',
  contactLabel: 'Let’s work together',
  email: 'vincenyamu@gmail.com',
  navigation: [
    { id: 'home', label: 'Home', href: '#home', shortcut: 'h' },
    { id: 'brief', label: 'Brief', href: '#brief', shortcut: 'b' },
    { id: 'work', label: 'Work', href: '#work', shortcut: 'w' },
    { id: 'role', label: 'Role', href: '#role', shortcut: 'r', wideOnly: true },
    { id: 'play', label: 'Lab', href: '#play', shortcut: 'p', wideOnly: true },
    { id: 'about', label: 'Story', href: '#about', shortcut: 'a' },
    { id: 'contact', label: 'Contact', href: '#contact', shortcut: 'c' },
  ],
  contactHeadline: {
    before: 'Bring an idea. Let’s',
    words: ['build', 'test', 'launch', 'ship'],
    after: 'it this week.',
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
};

/** The FAQ chat's fixed lines; the heading copy comes from Prismic. */
export const FAQ_CHAT: Pick<FaqContent, 'greeting' | 'fallback' | 'entries'> = {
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
};
