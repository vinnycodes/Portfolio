'use client';

import {
  type FormEvent,
  type Ref,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { cn } from '@/lib/cn';
import type { Answer } from '@/lib/stevens-notes/answer';
import {
  ask,
  canLookFurther,
  countOpened,
  isBusy,
  lookFurther,
  markUsed,
  type Turn,
  useConversation,
} from '@/lib/stevens-notes/conversation';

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
  'Pick a question or ask your own. Every answer comes from the DOAC podcast, with the episode and minute behind each line.';
/** Episodes searched, for the dial's count. */
const EPISODES = 556;
/** Delay before the demo types, and per typed character, in ms. */
const TYPE_DELAY_MS = 900;
const TYPE_MS = 38;
/** How long a question takes to fly from where it was asked, in ms. */
const FLIGHT_MS = 520;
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
      if (text) text.nodeValue = String(1 + (Math.floor(now / 40) % EPISODES));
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

/** A fixture topic's answer, shaped like a real one, for the still. */
function sample(topic: number): Answer {
  const { heading, answer, notes } = TOPICS[topic]!;
  return {
    heading,
    answer,
    notes: notes.map((n) => ({
      text: NOTES[n]!.text,
      label: `Sample episode ${NOTES[n]!.episode}, at ${NOTES[n]!.at}`,
      url: '',
    })),
    next: [],
    topic: '',
    partial: false,
  };
}

/** The chip that looks further into a partial answer. */
const LOOK_FURTHER = 'Look further';

/** The stills' one turn: the sample answer to the preview question. */
const STILL: readonly Turn[] = [
  {
    id: 0,
    question: TOPICS[PREVIEW]!.question,
    topic: PREVIEW,
    phase: 'done',
    answer: sample(PREVIEW),
  },
];

/** The highest citation number in an answer so far. */
const citations = (answer: Answer) =>
  Math.max(0, ...[...answer.answer.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]!));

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

/** An answer: heading, the pen stroke, the text, and its notes once done. */
function Answered({ answer, done }: { answer: Answer; done: boolean }) {
  const sources = answer.notes.length;
  return (
    <>
      <h3 className={poster}>{answer.heading.replace(/\.$/, '')}.</h3>
      <svg viewBox="0 0 320 40" aria-hidden>
        <path
          pathLength={1}
          d="M4 31C42 20 92 8 118 8c12 0-22 15-12 17 14 3 112-14 206-20"
        />
      </svg>
      {/* Citations show as they stream in; their notes come at the end. */}
      <Cited text={answer.answer} sources={done ? sources : Infinity} />
      {sources ? (
        <ol className="text-base/[1.4]">
          {answer.notes.map((note, i) => (
            <li key={note.label}>
              <b className="font-semibold">{i + 1}</b>
              <div>{note.text}</div>
              {note.url ? (
                <a
                  href={note.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={countOpened}
                  className="text-sm underline-offset-2 hover:underline"
                >
                  {note.label}
                </a>
              ) : (
                <span className="text-sm">{note.label}</span>
              )}
            </li>
          ))}
        </ol>
      ) : null}
    </>
  );
}

interface StevensNotesProps {
  mode: NotesMode;
  /** True while the brief hides the screen (the Understand and Learn steps). */
  hidden: boolean;
  /** Told when a search starts and what it found, for the systems strip. */
  onReport?: (report: NotesReport) => void;
  ref?: Ref<NotesHandle>;
}

/**
 * StevensNotes, the idea the Monday brief builds (design: #snk): ask
 * anything, the dial spins while it searches every DOAC episode,
 * then the answer streams back with the episode and minute behind each
 * line, linking to that moment on YouTube. Questions fly into a running
 * conversation, as in Ask Vinny, and each answer offers follow-ups that
 * know what came before.
 *
 * The brief drives it through {@link NotesHandle}. On Envision it's a
 * wireframe and on Build its parts are named, both showing a still of one
 * answer; the first time it ships it types that question by itself,
 * unless the visitor got there first.
 * The conversation lives in lib/stevens-notes/conversation.ts, shared with
 * the expanded StevensNotes and kept for the tab; this component does the
 * screen's motion from it. The Envision and Build stills show a fixture
 * answer from {@link ./notes.ts} instead, whose keywords also pick where
 * the dial rests.
 *
 * Set in Anton and Host Grotesk, as the design has it (see fonts.ts).
 */
export function StevensNotes({
  mode,
  hidden,
  onReport,
  ref,
}: StevensNotesProps) {
  const conversation = useConversation();
  const [query, setQuery] = useState('');
  const [more, setMore] = useState(false);
  /** Bumped to stop the demo's typing. */
  const token = useRef(0);
  /** Where the newest question was asked from, for its flight. */
  const from = useRef<DOMRect | null>(null);
  /** Whether this screen has shown the conversation it opened on. */
  const shown = useRef(false);
  /** The last turn and phase the dial was set for. */
  const dialFor = useRef<string | null>(null);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const region = useRef<HTMLDivElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const { ring, count, spin, rest, jump } = useSpin();
  const time = useLaTime();
  const live = mode === 'live';
  // The stills show the sample answer; only the live screen shows the
  // shared conversation, so stepping back can't wipe it.
  const turns = live ? conversation.turns : STILL;
  const last = turns.at(-1);
  const busy = !!last && last.phase !== 'done';

  /**
   * Asks `question` as the next turn. `origin` is what it was asked from
   * (the box or a chip), for the flight into the conversation.
   */
  const send = (
    question: string,
    origin?: HTMLElement | null,
    auto = false
  ) => {
    const asked = question.trim();
    if (!asked || isBusy()) return;
    token.current++;
    const preset = TOPICS.findIndex((topic) => topic.question === asked);
    from.current = origin?.getBoundingClientRect() ?? null;
    setQuery('');
    void ask(asked, preset >= 0 ? preset : findTopic(asked), auto);
  };

  /** Looks further into the last answer, flying the chip in. */
  const further = (origin: HTMLElement) => {
    if (isBusy()) return;
    token.current++;
    from.current = origin.getBoundingClientRect();
    lookFurther();
  };

  /** The still for Envision and Build: one answer, dial at rest. */
  const preview = () => {
    token.current++;
    jump(PREVIEW);
    setQuery('');
    if (region.current) region.current.scrollTop = 0;
    if (screen.current) screen.current.scrollTop = 0;
  };

  /** On first shipping, types the preview question and asks it. */
  const demo = async () => {
    if (conversation.used || conversation.turns.length) return;
    const me = ++token.current;
    const question = TOPICS[PREVIEW]!.question;
    setQuery('');
    rest(-1);
    const still = reduced();
    await wait(still ? 0 : TYPE_DELAY_MS);
    if (!still)
      for (let i = 1; i <= question.length; i++) {
        if (me !== token.current) return;
        setQuery(question.slice(0, i));
        await wait(TYPE_MS);
      }
    if (me === token.current) send(question, input.current, true);
  };

  useImperativeHandle(ref, () => ({ preview, demo: () => void demo() }));

  // The dial follows the last turn: spins while it searches, eases to its
  // topic as the answer comes. A screen that opens partway (the expanded
  // one, or a step back to Ship) jumps straight to where things are.
  useEffect(() => {
    if (!live) {
      dialFor.current = null;
      return;
    }
    const key = last ? `${last.id} ${last.phase}` : 'none';
    if (key === dialFor.current) return;
    const first = dialFor.current === null;
    dialFor.current = key;
    if (!last) return void (first ? undefined : rest(-1));
    const topic = last.error ? -1 : last.topic;
    if (last.phase === 'searching') {
      spin();
      onReport?.({ busy: true });
      return;
    }
    if (first) jump(topic);
    else if (last.phase === 'settling' || last.error) rest(topic);
    if (last.phase === 'done' && !first) {
      onReport?.({
        busy: false,
        failed: !!last.error,
        found: last.found ?? 0,
        cited: last.answer?.notes.length ?? 0,
        seconds: last.seconds ?? 0,
        saved: last.saved ?? null,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, last?.id, last?.phase]);

  /** Scrolls so the newest question sits at the top, answer below it. */
  const follow = (behavior: ScrollBehavior) => {
    const turn = [...(thread.current?.children ?? [])].at(-1);
    const box = region.current;
    if (!(turn instanceof HTMLElement) || !box) return;
    if (box.scrollHeight > box.clientHeight + 1) {
      const top = turn.offsetTop - 8;
      if (top > box.scrollTop) box.scrollTo({ top, behavior });
      return;
    }
    // Small screens: the answer doesn't scroll on its own; the screen does.
    const page = screen.current;
    if (!page) return;
    const top =
      page.scrollTop +
      turn.getBoundingClientRect().top -
      page.getBoundingClientRect().top -
      16;
    if (top > page.scrollTop) page.scrollTo({ top, behavior });
  };

  // A new question asked here: fly it in from where it was asked, and
  // bring it to the top so the answer has room underneath (as Ask Vinny).
  useLayoutEffect(() => {
    const bubble = [...(thread.current?.children ?? [])].at(
      -1
    )?.firstElementChild;
    const start = from.current;
    from.current = null;
    if (!start || !(bubble instanceof HTMLElement)) return;
    const still = reduced();
    follow(still ? 'instant' : 'smooth');
    if (still) return;
    const to = bubble.getBoundingClientRect();
    bubble.animate(
      [
        {
          transform: `translate(${start.left - to.left}px, ${start.top - to.top}px)`,
          opacity: 0.2,
        },
        { opacity: 1, offset: 0.45 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: FLIGHT_MS, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' }
    );
  }, [turns.length]);

  // Until the question reaches the top, keep up with the answer as it grows.
  useEffect(() => {
    if (busy) follow(reduced() ? 'instant' : 'smooth');
  }, [turns, busy]);

  // Opened with a conversation already there: show its latest question.
  // The saved turns arrive just after the first render, so this waits for
  // them, once. A question being answered is followed by the effect above.
  useEffect(() => {
    if (!live || shown.current || !last) return;
    shown.current = true;
    if (last.phase === 'done') follow('instant');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, last?.id]);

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
    if (thread.current) observer.observe(thread.current);
    return () => {
      el.removeEventListener('scroll', check);
      observer.disconnect();
    };
  }, []);

  // Stop the demo's typing if this screen goes away.
  useEffect(
    () => () => {
      token.current++;
    },
    []
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!query.trim()) return input.current?.focus();
    send(query, input.current);
  };

  const state = !last
    ? 'idle'
    : last.error
      ? 'miss'
      : last.answer
        ? 'answer'
        : 'busy';
  const done = last?.phase === 'done';
  const sources = last?.answer
    ? done
      ? last.answer.notes.length
      : citations(last.answer)
    : 0;
  const dialCount = state === 'idle' || state === 'busy' ? EPISODES : sources;
  const caption =
    state === 'idle'
      ? 'episodes'
      : state === 'busy'
        ? 'searching'
        : sources === 1
          ? 'source'
          : 'sources';
  const active = last?.answer ? last.topic : -1;
  // Follow-ups from the last answer (led by "Look further" when it told
  // only part of the story); the starters before there is one.
  const chips = busy
    ? []
    : last?.answer?.next.length || canLookFurther(last)
      ? [...(canLookFurther(last) ? [LOOK_FURTHER] : []), ...last!.answer!.next]
      : CHIPS.map((i) => TOPICS[i]!.question);

  return (
    <div
      ref={screen}
      className={cn(styles.screen, 'font-grotesk')}
      data-mode={mode}
      data-state={state}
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
          <form className={styles.form} onSubmit={submit} noValidate>
            <Part name="QuestionBox" low />
            <label
              htmlFor="sn-question"
              className="block font-poster text-[clamp(1.75rem,3.2vw,2.625rem)]/[1.06] uppercase"
            >
              Hundreds of conversations.
              <br />
              One question.
            </label>
            <p id="sn-about" className={cn(styles.about, 'text-lg/[1.4]')}>
              Explore the ideas, lessons and perspectives shared on The Diary Of
              A CEO.
            </p>
            <div className={styles.field}>
              <input
                ref={input}
                id="sn-question"
                type="text"
                maxLength={160}
                placeholder="What are you curious about?"
                aria-describedby="sn-about"
                autoComplete="off"
                enterKeyHint="search"
                value={query}
                onFocus={() => {
                  token.current++;
                  markUsed();
                }}
                onChange={(event) => setQuery(event.target.value)}
                className="h-11.5 min-w-0 flex-1 bg-transparent text-lg text-white outline-0"
              />
              <button
                type="submit"
                aria-label="Ask"
                disabled={busy}
                className={styles.go}
              >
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
            <div ref={thread} aria-live="polite">
              {turns.length ? null : (
                <div className={styles.result}>
                  <p className="text-lg/[1.5]">{INTRO}</p>
                </div>
              )}
              {turns.map((turn) => (
                <div key={turn.id} className={styles.result}>
                  <p className={cn(styles.asked, 'text-lg/[1.4]')}>
                    {turn.further ? LOOK_FURTHER : turn.question}
                  </p>
                  {turn.answer || turn.error ? null : (
                    <p className={cn(styles.wait, 'text-lg/[1.5]')}>
                      Searching {EPISODES} episodes
                    </p>
                  )}
                  {turn.error ? (
                    <>
                      <h3 className={poster}>Couldn’t answer that</h3>
                      <p className="text-lg/[1.5]">{turn.error}</p>
                    </>
                  ) : null}
                  {turn.answer ? (
                    <Answered
                      answer={turn.answer}
                      done={turn.phase === 'done'}
                    />
                  ) : null}
                </div>
              ))}
            </div>
            <div className={styles.chips}>
              {chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className="text-ui"
                  onClick={(event) =>
                    chip === LOOK_FURTHER
                      ? further(event.currentTarget)
                      : send(chip, event.currentTarget)
                  }
                >
                  {chip}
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
            active={active}
            count={dialCount}
            caption={caption}
            onPick={(i) => send(TOPICS[i]!.question, input.current)}
          />
        </div>
      </div>
    </div>
  );
}
