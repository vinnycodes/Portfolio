'use client';

import { cn } from '@/lib/cn';
import { type FormEvent, useEffect, useRef, useState } from 'react';

import styles from './Concept.module.scss';
import { Dial, STEP } from './Dial';
import { findTopic, NOTES, TOPICS } from './notes';

/** How long the demo "searches" before answering, in ms. */
const SEARCH_MS = 1100;

type State =
  | { kind: 'idle' }
  | { kind: 'busy'; question: string }
  | { kind: 'answer'; topic: number }
  | { kind: 'miss'; question: string };

/** Los Angeles time, e.g. "9:41 AM"; empty until mounted so hydration matches. */
function useLaTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'America/Los_Angeles',
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/**
 * Spins the dial's ring while searching and eases a topic to the pointer
 * after. Writes the ring's transform directly, so no re-render per frame.
 * With reduced motion it jumps.
 */
function useSpin() {
  const ring = useRef<SVGGElement>(null);
  const angle = useRef(0);
  const speed = useRef(0);
  const frame = useRef(0);

  const put = () =>
    ring.current?.setAttribute(
      'transform',
      `rotate(${angle.current.toFixed(2)} 280 280)`
    );
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const spin = () => {
    cancelAnimationFrame(frame.current);
    if (still()) return;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      speed.current += (0.62 - speed.current) * 0.06;
      angle.current += speed.current * dt;
      put();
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
    if (still()) {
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

  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return { ring, spin, rest };
}

/** The answer with its `[n]` citations raised as superscripts. */
function Cited({ text }: { text: string }) {
  return (
    <p className="text-lg/[1.5]">
      {text.split(/(\[\d+\])/).map((part, i) =>
        /^\[\d+\]$/.test(part) ? (
          <sup key={i} className="text-[0.8125rem] leading-[0] font-semibold">
            {part.slice(1, -1)}
          </sup>
        ) : (
          part
        )
      )}
    </p>
  );
}

/**
 * The StevensNotes concept demo (design: .snbox): ask what you're stuck
 * on, the dial spins while it "searches" the sample notes, then the answer
 * appears with the episode and minute behind each line. Runs entirely in
 * the browser on the fixture in {@link ./notes.ts}.
 *
 * Set in Anton and Host Grotesk, as the design has it (see fonts.ts).
 */
export function StevensNotes() {
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [query, setQuery] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { ring, spin, rest } = useSpin();
  const time = useLaTime();

  useEffect(() => () => clearTimeout(timer.current), []);

  const ask = (question: string) => {
    const asked = question.trim();
    if (!asked) return;
    clearTimeout(timer.current);
    setQuery(asked);
    setState({ kind: 'busy', question: asked });
    spin();
    timer.current = setTimeout(() => {
      const topic = findTopic(asked);
      rest(topic);
      setState(
        topic < 0
          ? { kind: 'miss', question: asked }
          : { kind: 'answer', topic }
      );
    }, SEARCH_MS);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    ask(query);
  };

  const shown = state.kind === 'answer' ? TOPICS[state.topic]! : undefined;
  const count = shown ? shown.notes.length : NOTES.length;
  const caption = shown ? 'notes cited' : 'sample notes';

  return (
    <div className={cn(styles.screen, 'font-grotesk')} data-state={state.kind}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 text-sm text-[#a6a6a6]">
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
          <form onSubmit={submit} noValidate>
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
            className={styles.answer}
            tabIndex={0}
            role="region"
            aria-label="Answer"
          >
            <div
              className={styles.result}
              aria-live="polite"
              key={state.kind + (shown?.label ?? '')}
            >
              {state.kind === 'busy' ? (
                <p className={styles.wait}>Searching the notes…</p>
              ) : null}
              {state.kind === 'miss' ? (
                <>
                  <h3 className="font-poster text-[clamp(1.75rem,3vw,2.375rem)]/[1.06] text-balance uppercase">
                    Nothing on that yet
                  </h3>
                  <p className="text-lg/[1.5]">
                    These sample notes cover five topics. Try one of them.
                  </p>
                </>
              ) : null}
              {shown ? (
                <>
                  <h3 className="font-poster text-[clamp(1.75rem,3vw,2.375rem)]/[1.06] text-balance uppercase">
                    {shown.heading}
                  </h3>
                  <svg viewBox="0 0 260 14" aria-hidden>
                    <path pathLength={1} d="M3 9c40-6 90-7 140-4s80 4 114-1" />
                  </svg>
                  <Cited text={shown.answer} />
                  <ol className="text-base/[1.4]">
                    {shown.notes.map((n, i) => (
                      <li key={n}>
                        <b>{i + 1}</b>
                        {NOTES[n]!.text}
                        <span className="text-sm">
                          Episode {NOTES[n]!.episode} · {NOTES[n]!.at}
                        </span>
                      </li>
                    ))}
                  </ol>
                </>
              ) : null}
            </div>
            {state.kind === 'busy' ? null : (
              <div className={styles.chips}>
                {TOPICS.filter(
                  (_, i) => state.kind !== 'answer' || i !== state.topic
                ).map((topic) => (
                  <button
                    key={topic.label}
                    type="button"
                    className="text-ui"
                    onClick={() => ask(topic.question)}
                  >
                    {topic.question}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className={styles.dialWrap}>
          <Dial
            ref={ring}
            active={state.kind === 'answer' ? state.topic : -1}
            count={count}
            caption={caption}
            onPick={(i) => ask(TOPICS[i]!.question)}
          />
        </div>
      </div>
    </div>
  );
}
