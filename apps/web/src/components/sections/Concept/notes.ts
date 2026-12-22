/**
 * Sample data for the StevensNotes concept demo. These notes are invented
 * placeholders, not Steven's words; the page says so under the demo.
 * Kept in code, not Prismic, because it is the demo's fixture.
 */

/** One note: what was said, the episode and the minute. */
export interface Note {
  text: string;
  episode: number;
  at: string;
}

/** A topic on the dial: its question, the words that find it, and its answer. */
export interface Topic {
  label: string;
  question: string;
  keywords: readonly string[];
  /** Indexes into {@link NOTES}, in the order the answer cites them. */
  notes: readonly number[];
  heading: string;
  /** The answer; `[n]` cites the topic's nth note. */
  answer: string;
}

export const NOTES: readonly Note[] = [
  {
    text: 'Ask what they taught themselves last year.',
    episode: 12,
    at: '14:20',
  },
  {
    text: 'The first ten people decide how the next hundred behave.',
    episode: 31,
    at: '41:05',
  },
  {
    text: 'If hiring feels like a distraction, it probably is the work.',
    episode: 47,
    at: '08:52',
  },
  {
    text: 'Say their problem back better than they said it.',
    episode: 8,
    at: '33:48',
  },
  {
    text: 'Silence after the price is part of the pitch.',
    episode: 38,
    at: '19:26',
  },
  {
    text: 'Hard and pointless feel the same on a bad day.',
    episode: 19,
    at: '22:37',
  },
  {
    text: 'Write down what would make you stop before you start.',
    episode: 26,
    at: '57:11',
  },
  { text: 'Make the good choice the lazy one.', episode: 22, at: '1:04:15' },
  { text: 'Protect the first two hours of the day.', episode: 35, at: '12:09' },
  {
    text: 'The cheapest test is the one you can run this afternoon.',
    episode: 44,
    at: '27:09',
  },
  {
    text: 'If nobody notices it missing, it was never the product.',
    episode: 15,
    at: '38:30',
  },
];

const words = (list: string) => list.split(' ');

export const TOPICS: readonly Topic[] = [
  {
    label: 'Hiring',
    question: 'How do I hire my first ten people?',
    keywords: words(
      'hire hiring hires team people staff culture recruit candidate interview employee employees'
    ),
    notes: [0, 1, 2],
    heading: 'Hire for what they teach themselves',
    answer:
      'Ask each candidate what they taught themselves last year [1]. Then take your time, because the first ten people decide how the next hundred behave [2]. If it feels like a distraction, it probably is the work [3].',
  },
  {
    label: 'Selling',
    question: 'How do I get better at selling?',
    keywords: words(
      'sell selling sales sale customer customers client clients price pricing pitch money charge'
    ),
    notes: [3, 4],
    heading: 'Say their problem better than they do',
    answer:
      'Start by describing the customer’s problem back to them, more clearly than they did [1]. Then name the price and stop talking [2].',
  },
  {
    label: 'Quitting',
    question: 'How do I know when to quit?',
    keywords: words('quit quitting stop leave leaving give drop job walk'),
    notes: [6, 5],
    heading: 'Set the stopping point before you start',
    answer:
      'Write down what would make you stop before you begin [1]. That way you aren’t deciding on a bad day, when hard and pointless feel the same [2].',
  },
  {
    label: 'Focus',
    question: 'How do I stay focused?',
    keywords: words(
      'focus focused habit habits routine time distracted distraction busy discipline morning procrastinate'
    ),
    notes: [8, 7],
    heading: 'Guard the first two hours',
    answer:
      'Protect the start of the day before anyone else can ask for it [1]. Then set things up so the good choice is also the lazy one [2].',
  },
  {
    label: 'Testing',
    question: 'Is my idea any good?',
    keywords: words(
      'test testing idea ideas experiment launch product build start startup validate business'
    ),
    notes: [9, 10],
    heading: 'Find out this afternoon',
    answer:
      'Run the cheapest test you can today rather than planning a better one [1]. Then take it away and see if anyone notices [2].',
  },
];

/** The topic whose keywords best match the question, or -1 for none. */
export function findTopic(question: string): number {
  const asked = question.toLowerCase().match(/[a-z]{3,}/g) ?? [];
  let best = -1;
  let score = 0;
  TOPICS.forEach((topic, i) => {
    const hits = asked.filter((word) => topic.keywords.includes(word)).length;
    if (hits > score) {
      score = hits;
      best = i;
    }
  });
  return best;
}
