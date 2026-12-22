/**
 * The Monday brief's fixture: an imagined note from Steven, the five steps
 * from note to keep-or-drop, and what the window shows at each. Invented
 * sample data, as the footnote under the demo says, so it lives in code
 * beside the demo rather than in Prismic. The demo itself is StevensNotes
 * ({@link ./StevensNotes.tsx}, data in {@link ./notes.ts}).
 */

/** The imagined note the brief starts from. */
export const NOTE = {
  label: 'An imagined note, Monday 9:04 am',
  bullets: [
    'Put my DOAC notes online',
    'People should be able to ask them anything',
    'Show which episode the answer came from',
    'Can we try it this week?',
  ],
} as const;

/** One step: its name, a line on it, and the window's address bar. */
export interface Step {
  name: string;
  text: string;
  url: string;
}

export const STEPS: readonly Step[] = [
  {
    name: 'Understand',
    text: 'Who it’s for, and what would make it worth keeping.',
    url: 'Questions before anything gets built',
  },
  {
    name: 'Envision',
    text: 'A rough shape we can both point at, the same day.',
    url: 'Sketch',
  },
  {
    name: 'Build',
    text: 'Designed and engineered from parts we can reuse.',
    url: 'localhost:3000',
  },
  {
    name: 'Ship',
    text: 'Live and connected. Ask it something.',
    url: 'StevensNotes, concept demo',
  },
  {
    name: 'Learn',
    text: 'Look at what people did, then keep it or drop it.',
    url: 'After one week, sample numbers',
  },
];

/** Step indexes the demo keys off. */
export const SHIP = 3;
export const LEARN = 4;

/** The Understand step's questions, answered before building. */
export const QUESTIONS: readonly (readonly [string, string])[] = [
  [
    'Who it’s for',
    'People stuck on a decision tonight, not looking for a two-hour episode',
  ],
  [
    'What changes',
    'They get an answer in seconds, and know which episode to play next',
  ],
  ['Smallest version', 'Notes from ten episodes and one question box'],
  [
    'How we’d know',
    'One in four people come back the next week. We agree that before I build',
  ],
  [
    'What I’d ask you',
    'Which notes are yours to share? Is this free, or for members?',
  ],
];

/** The Learn step: what a week of use looked like. */
export const LEARNED = {
  question: 'Do people come back and ask again?',
  funnel: [
    ['Asked a question', 1900],
    ['Opened an episode', 820],
    ['Came back in a week', 570],
  ] as const,
  keep: 'Nearly one in three came back, past the one in four we agreed on Monday. Add the next fifty episodes, and test a version for members.',
  drop: 'Switch it off, tell the people who used it why, and reuse the search on the next idea. Nothing here needs to run just because it was built.',
};

/** The systems under the window, each picking up what the demo does. */
export const SYSTEMS = ['Search', 'Answer', 'CRM', 'Warehouse'] as const;

/** What each system does, shown on the Build step. */
export const SYSTEM_ROLES = [
  'Finds the closest notes',
  'Writes only from those notes',
  'Saves what people ask about',
  'Counts questions, not names',
] as const;

/** A system's line and whether it lit up. */
export interface SystemState {
  text: string;
  state?: 'ok' | 'no';
}

/** The systems' lines while nothing is happening at a step. */
export function idleSystems(step: number): SystemState[] {
  if (step === 2) return SYSTEM_ROLES.map((text) => ({ text }));
  const text =
    step === LEARN
      ? 'Connected'
      : step === SHIP
        ? 'Waiting for a question'
        : 'Not connected yet';
  const state = step === LEARN ? 'ok' : undefined;
  return SYSTEMS.map(() => ({ text, state }));
}

/** What the demo reports: searching, or the notes it answered from. */
export type NotesReport =
  { busy: true } | { busy: false; notes: number; topic: string };

/** Each system's line once the demo has answered (or found nothing). */
export function answeredSystems(
  report: Extract<NotesReport, { busy: false }>
): SystemState[] {
  const n = report.notes;
  if (!n)
    return [
      { text: 'No match', state: 'no' },
      { text: 'Said so, made nothing up', state: 'no' },
      { text: 'Nothing to save', state: 'no' },
      { text: 'Logged as a gap to fill', state: 'ok' },
    ];
  const s = n === 1 ? '' : 's';
  return [
    { text: `Found ${n} note${s}`, state: 'ok' },
    { text: `Written, ${n} source${s} cited`, state: 'ok' },
    { text: `Topic saved: ${report.topic}`, state: 'ok' },
    { text: 'Logged without a name', state: 'ok' },
  ];
}
