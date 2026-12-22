'use client';

import {
  type FormEvent,
  type Ref,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';

import { cn } from '@/lib/cn';

import type { NotesReport } from './brief';
import { Dial, STEP } from './Dial';
import { findTopic, NOTES, TOPICS } from './notes';
import styles from './StevensNotes.module.scss';

/** How the brief shows the screen: a wireframe, parts named, or live. */
export type NotesMode = 'sketch' | 'build' | 'live';

/** What the brief can tell the demo to do as it changes step. */
export interface NotesHandle {
  /** Show the still: one answer, dial at rest (Envision and Build). */
  preview: () => void;
  /** Type the still's question and ask it, unless the visitor has (Ship). */
  demo: () => void;
}

/** The topic shown in the sketch and build stills, and asked by the demo. */
const PREVIEW = 2;
/** The questions offered under the answer (all but Focus, as designed). */
const CHIPS = [0, 1, 2, 4];
const INTRO =
  'Ask anything, or pick a question. The answer comes back with the notes it was built from.';
/** How long the demo "searches", then settles the dial, in ms. */
const SEARCH_MS = 1500;
const SETTLE_MS = 650;
/** Delay before the demo types, and per typed character, in ms. */
const TYPE_DELAY_MS = 900;
const TYPE_MS = 38;

type State =
  | { kind: 'idle' }
  | { kind: 'busy' }
  | { kind: 'answer'; topic: number }
  | { kind: 'miss' };

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Los Angeles time, e.g. "09:41"; empty until mounted so hydration matches. */
function useLaTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Los_Angeles',
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/**
 * Spins the dial's ring while searching, counting through the notes, and
 * eases a topic to the pointer after. Writes the ring's transform and the
 * count's text node directly, so no re-render per frame. With reduced
 * motion it jumps.
 */
function useSpin() {
  const ring = useRef<SVGGElement>(null);
  const count = useRef<SVGTextElement>(null);
  const angle = useRef(0);
  const speed = useRef(0);
  const frame = useRef(0);

  const put = () =>
    ring.current?.setAttribute(
      'transform',
      `rotate(${angle.current.toFixed(2)} 280 280)`
    );

  const spin = () => {
    cancelAnimationFrame(frame.current);
    if (reduced()) return;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      speed.current += (0.62 - speed.current) * 0.06;
      angle.current += speed.current * dt;
      put();
      // The text node React rendered, so React's next update still lands.
      const text = count.current?.firstChild;
      if (text)
        text.nodeValue = String(1 + (Math.floor(now / 70) % NOTES.length));
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  /** Eases `topic` to the top, or a quarter turn on for none. */
  const rest = (topic: number) => {
    cancelAnimationFrame(frame.current);
    const from = angle.current;
    const turn = (((-topic * STEP - from) % 360) + 360) % 360;
    const to = topic < 0 ? from + 90 : from + turn + (speed.current ? 360 : 0);
    speed.current = 0;
    if (reduced()) {
      angle.current = to;
      return put();
    }
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / 1300));
      angle.current = from + (to - from) * (1 - (1 - p) ** 3);
      put();
      if (p < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  /** Stops and sets `topic` at the pointer at once. */
  const jump = (topic: number) => {
    cancelAnimationFrame(frame.current);
    speed.current = 0;
    angle.current = -topic * STEP;
    put();
  };

  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return { ring, count, spin, rest, jump };
}

/** A part's component name, shown on the Build step (design: [data-c]). */
function Part({ name, low }: { name: string; low?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        styles.part,
        low && styles.low,
        'font-mono text-xs leading-none font-medium'
      )}
    >
      {name}
    </span>
  );
}

/** The answer with its `[n]` citations raised as superscripts. */
function Cited({ text, sources }: { text: string; sources: number }) {
  return (
    <p className="text-lg/[1.5]">
      {text.split(/(\s*\[\d+\])/).map((part, i) => {
        const cite = part.match(/\[(\d+)\]/);
        if (!cite) return part;
        const n = Number(cite[1]);
        return n >= 1 && n <= sources ? (
          <sup key={i} className="text-[0.8125rem] leading-[0] font-semibold">
            {n}
          </sup>
        ) : null;
      })}
    </p>
  );
}

const poster =
  'block font-poster text-[clamp(1.75rem,3vw,2.375rem)]/[1.06] text-balance uppercase';

interface StevensNotesProps {
  mode: NotesMode;
  /** True while the brief hides the screen (the Understand and Learn steps). */
  hidden: boolean;
  /** Told when a search starts and what it found, for the systems strip. */
  onReport?: (report: NotesReport) => void;
  ref?: Ref<NotesHandle>;
}

/**
 * StevensNotes, the idea the Monday brief builds (design: #snk): ask what
 * you're stuck on, the dial spins while it "searches" the sample notes,
 * then the answer comes back with the episode and minute behind each line.
 *
 * The brief drives it through {@link NotesHandle}. On Envision it's a
 * wireframe and on Build its parts are named, both showing a still of one
 * answer; the first time it ships it types that question by itself,
 * unless the visitor got there first.
 * Runs entirely in the browser on the fixture in {@link ./notes.ts}. The
 * design also sends open questions to an AI where its page can reach one;
 * this site doesn't, so those fall back to the keyword match.
 *
 * Set in Anton and Host Grotesk, as the design has it (see fonts.ts).
 */
export function StevensNotes({
  mode,
  hidden,
  onReport,
  ref,
}: StevensNotesProps) {
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [query, setQuery] = useState('');
  const [more, setMore] = useState(false);
  const token = useRef(0);
  const used = useRef(false);
  const screen = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const region = useRef<HTMLDivElement>(null);
  const { ring, count, spin, rest, jump } = useSpin();
  const time = useLaTime();
  const live = mode === 'live';

  /** Shows the answer from its top; on small screens, scrolls to the form. */
  const reveal = () => {
    if (region.current) region.current.scrollTop = 0;
    const box = screen.current;
    if (!box || !form.current || !matchMedia('(max-width: 820px)').matches)
      return;
    const top =
      box.scrollTop +
      form.current.getBoundingClientRect().top -
      box.getBoundingClientRect().top -
      16;
    box.scrollTo({ top, behavior: reduced() ? 'auto' : 'smooth' });
  };

  const ask = async (question: string, auto = false) => {
    const asked = question.trim();
    if (!asked) return;
    if (!auto) used.current = true;
    const me = ++token.current;
    setQuery(asked);
    setState({ kind: 'busy' });
    onReport?.({ busy: true });
    spin();
    await wait(SEARCH_MS);
    if (me !== token.current) return;
    const preset = TOPICS.findIndex((topic) => topic.question === asked);
    const topic = preset >= 0 ? preset : findTopic(asked);
    rest(topic);
    await wait(reduced() ? 0 : SETTLE_MS);
    if (me !== token.current) return;
    setState(topic < 0 ? { kind: 'miss' } : { kind: 'answer', topic });
    onReport?.({
      busy: false,
      notes: topic < 0 ? 0 : TOPICS[topic]!.notes.length,
      topic: topic < 0 ? '' : TOPICS[topic]!.label.toLowerCase(),
    });
    requestAnimationFrame(reveal);
  };

  /** The still for Envision and Build: one answer, dial at rest. */
  const preview = () => {
    token.current++;
    jump(PREVIEW);
    setQuery(TOPICS[PREVIEW]!.question);
    setState({ kind: 'answer', topic: PREVIEW });
    if (region.current) region.current.scrollTop = 0;
    if (screen.current) screen.current.scrollTop = 0;
  };

  /** On first shipping, types the preview question and asks it. */
  const demo = async () => {
    if (used.current) return;
    const me = ++token.current;
    const question = TOPICS[PREVIEW]!.question;
    setQuery('');
    setState({ kind: 'idle' });
    const still = reduced();
    await wait(still ? 0 : TYPE_DELAY_MS);
    if (!still)
      for (let i = 1; i <= question.length; i++) {
        if (used.current || me !== token.current) return;
        setQuery(question.slice(0, i));
        await wait(TYPE_MS);
      }
    if (!used.current && me === token.current) void ask(question, true);
  };

  useImperativeHandle(ref, () => ({ preview, demo: () => void demo() }));

  // Fades the answer's foot while there's more to scroll (design: .more).
  useEffect(() => {
    const el = region.current;
    if (!el) return;
    const check = () =>
      setMore(el.scrollHeight - el.scrollTop - el.clientHeight > 8);
    check();
    el.addEventListener('scroll', check, { passive: true });
    const observer = new ResizeObserver(check);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => {
      el.removeEventListener('scroll', check);
      observer.disconnect();
    };
  }, []);

  useEffect(
    () => () => {
      token.current++;
    },
    []
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!query.trim()) return form.current?.querySelector('input')?.focus();
    void ask(query);
  };

  const shown = state.kind === 'answer' ? TOPICS[state.topic]! : undefined;
  const sources = shown?.notes.length ?? 0;
  const dialCount =
    state.kind === 'idle' || state.kind === 'busy' ? NOTES.length : sources;
  const caption =
    state.kind === 'idle'
      ? 'sample notes'
      : state.kind === 'busy'
        ? 'searching'
        : sources === 1
          ? 'source'
          : 'sources';

  return (
    <div
      ref={screen}
      className={cn(styles.screen, 'font-grotesk')}
      data-mode={mode}
      data-state={state.kind}
      inert={!live || hidden}
    >
      <div className={cn(styles.top, 'text-sm text-[#a6a6a6]')}>
        <span className="text-base font-extrabold text-white uppercase">
          StevensNotes
        </span>
        <span>
          ( LA ) <time>{time}</time>
        </span>
        <span className="text-right max-compact:hidden">Concept by Vinny</span>
      </div>
      <div className={styles.grid}>
        <div className={styles.ask}>
          <form ref={form} className={styles.form} onSubmit={submit} noValidate>
            <Part name="QuestionBox" low />
            <label
              htmlFor="sn-question"
              className="block font-poster text-[clamp(2rem,3.7vw,3rem)]/[1.06] uppercase"
            >
              What are you stuck on?
            </label>
            <div className={styles.field}>
              <input
                id="sn-question"
                type="text"
                maxLength={160}
                placeholder="Ask a question"
                autoComplete="off"
                enterKeyHint="search"
                value={query}
                onFocus={() => {
                  used.current = true;
                }}
                onChange={(event) => setQuery(event.target.value)}
                className="h-11.5 min-w-0 flex-1 bg-transparent text-lg text-white outline-0"
              />
              <button type="submit" aria-label="Ask" className={styles.go}>
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </form>
          <div
            ref={region}
            className={styles.answer}
            data-more={more || undefined}
            tabIndex={0}
            role="region"
            aria-label="Answer"
          >
            <Part name="AnswerWithSources" />
            <div
              className={styles.result}
              aria-live="polite"
              key={state.kind + (shown?.label ?? '')}
            >
              {state.kind === 'idle' ? (
                <p className="text-lg/[1.5]">{INTRO}</p>
              ) : null}
              {state.kind === 'busy' ? (
                <p className={cn(styles.wait, 'text-lg/[1.5]')}>
                  Searching the sample notes
                </p>
              ) : null}
              {state.kind === 'miss' ? (
                <>
                  <h3 className={poster}>Nothing on that yet</h3>
                  <p className="text-lg/[1.5]">
                    This demo only has {NOTES.length} sample notes, on hiring,
                    selling, quitting, focus and testing an idea. Try one of
                    those.
                  </p>
                </>
              ) : null}
              {shown ? (
                <>
                  <h3 className={poster}>
                    {shown.heading.replace(/\.$/, '')}.
                  </h3>
                  <svg viewBox="0 0 320 40" aria-hidden>
                    <path
                      pathLength={1}
                      d="M4 31C42 20 92 8 118 8c12 0-22 15-12 17 14 3 112-14 206-20"
                    />
                  </svg>
                  <Cited text={shown.answer} sources={sources} />
                  <ol className="text-base/[1.4]">
                    {shown.notes.map((n, i) => (
                      <li key={n}>
                        <b className="font-semibold">{i + 1}</b>
                        <div>{NOTES[n]!.text}</div>
                        <span className="text-sm">
                          Sample episode {NOTES[n]!.episode}, at {NOTES[n]!.at}
                        </span>
                      </li>
                    ))}
                  </ol>
                </>
              ) : null}
            </div>
            <div className={styles.chips}>
              {CHIPS.map((i) => (
                <button
                  key={TOPICS[i]!.label}
                  type="button"
                  className="text-ui"
                  onClick={() => void ask(TOPICS[i]!.question)}
                >
                  {TOPICS[i]!.question}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.dialWrap}>
          <Part name="TopicDial" />
          <Dial
            ref={ring}
            countRef={count}
            active={state.kind === 'answer' ? state.topic : -1}
            count={dialCount}
            caption={caption}
            onPick={(i) => void ask(TOPICS[i]!.question)}
          />
        </div>
      </div>
    </div>
  );
}
