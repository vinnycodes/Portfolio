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
  email: 'hello@vinnybuilds.com',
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
export const FAQ_CHAT: Pick<
  FaqContent,
  'greeting' | 'fallback' | 'disclosure' | 'email'
> = {
  greeting: 'Hi, I can answer questions about Vinny’s work and background.',
  fallback:
    'I couldn’t answer that just now. Try again in a moment, or email Vinny directly.',
  disclosure: 'Answers are written by AI from Vinny’s own words.',
  email: SITE.email,
};
