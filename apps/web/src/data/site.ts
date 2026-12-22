import type { FaqContent, SiteSettings } from '@/types/content';

/**
 * Site-wide settings, kept in code rather than Prismic: name and brand,
 * contact details, footer heading and social links. Only the contact
 * button's text comes from Prismic (the Globals document).
 */
export const SITE: SiteSettings = {
  status: 'verified',
  name: 'Vinny Nyamu',
  brand: { prefix: 'Vinny', accent: 'Builds', emoji: '🧑🏿‍💻' },
  title: 'Vinny Nyamu · Portfolio',
  description:
    'Selected work, experiments, and the ideas shaping what comes next.',
  location: 'Los Angeles, CA',
  timeZone: 'America/Los_Angeles',
  contactLabel: 'Let’s work together',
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
};

/** The FAQ chat's fixed lines; the heading copy comes from Prismic. */
export const FAQ_CHAT: Pick<FaqContent, 'greeting' | 'fallback'> = {
  greeting: 'Hi, I can answer questions about Vinny’s work and background.',
  fallback:
    'I don’t have an answer for that yet. Use the contact links to ask Vinny directly.',
};
