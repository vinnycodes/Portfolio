'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';

import { MockWindow } from '@/components/ui/MockWindow';
import { cn } from '@/lib/cn';

import styles from './Brief.module.scss';
import { ADDRESSES, BRIEFS, SERVICES, STEPS } from './briefs';

/** Time between steps while the demo plays itself, in ms. */
const AUTOPLAY_MS = 2600;
const LIVE = 3;
const LEARN = 4;

/** A part's component name, shown on the Build step (design: [data-c]). */
function Part({ name }: { name: string }) {
  return (
    <span
      aria-hidden
      className={cn(styles.part, 'font-mono text-xs leading-none font-medium')}
    >
      {name}
    </span>
  );
}

/**
 * The Monday brief demo (design: #brief .mb): pick a brief, then step from
 * Steven's bullet points to first questions, a wireframe, named parts, a
 * live page whose form reports to each service, and a week of results
 * with a keep-or-drop call. It plays itself up to the live page once it
 * scrolls into view, until the visitor takes over. Runs entirely in the
 * browser on the fixture in {@link ./briefs.ts}; nothing is sent.
 */
export function MondayBrief() {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [events, setEvents] = useState<readonly (string | undefined)[]>([]);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [call, setCall] = useState<'keep' | 'drop'>(BRIEFS[0]!.result.call);
  const auto = useRef(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const brief = BRIEFS[index]!;
  const Art = brief.art;

  const clearEvents = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setEvents([]);
    setMessage('');
  };

  const go = (next: number) => {
    clearEvents();
    setStep(next);
  };

  const pick = (next: number) => {
    auto.current = false;
    clearEvents();
    setIndex(next);
    setCall(BRIEFS[next]!.result.call);
    setEmail('');
    setStep(0);
  };

  // Plays the steps up to the live page once the demo is in view.
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const advance = () => {
      if (!auto.current) return;
      setStep((current) => {
        if (current >= LIVE) return current;
        if (current + 1 < LIVE) timer = setTimeout(advance, AUTOPLAY_MS);
        return current + 1;
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || !auto.current)
          return;
        observer.disconnect();
        timer = setTimeout(advance, AUTOPLAY_MS);
      },
      { threshold: 0.45 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    auto.current = false;
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setMessage(
        'Enter an email like you@example.com. It stays in this browser.'
      );
      return;
    }
    clearEvents();
    brief.events.forEach((text, i) => {
      timers.current.push(
        setTimeout(
          () => {
            setEvents((current) => {
              const next = [...current];
              next[i] = text;
              return next;
            });
            if (i === SERVICES.length - 1) {
              setMessage(brief.success);
              setEmail('');
            }
          },
          350 + i * 450
        )
      );
    });
  };

  const idleStatus =
    step === LEARN
      ? 'Connected'
      : step === LIVE
        ? 'Waiting'
        : 'Not connected yet';
  const top = brief.result.funnel[0]![1];
  const [bg, fg, button, buttonText] = brief.colors;

  return (
    <div ref={root} className={styles.layout}>
      <div>
        <div
          className="mb-4.5 flex flex-wrap gap-2"
          role="group"
          aria-label="Choose a brief"
        >
          {BRIEFS.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={i === index}
              className={styles.pick}
              onClick={() => pick(i)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className={styles.note}>
          <b className="text-ui font-medium text-text-muted">Monday, 9:04 am</b>
          <ul className="mt-2 min-h-32 list-disc pl-4.5 max-layout:min-h-0">
            {brief.bullets.map((bullet) => (
              <li key={bullet} className="py-0.5">
                {bullet}
              </li>
            ))}
          </ul>
        </div>
        <ol className={styles.steps}>
          {STEPS.map((item, i) => (
            <li key={item.name}>
              <button
                type="button"
                aria-current={i === step ? 'step' : undefined}
                onClick={() => {
                  auto.current = false;
                  go(i);
                }}
              >
                <b className="font-display text-[1.4375rem]/[1.2] font-normal">
                  {item.name}
                </b>
                <span className="text-ui">{item.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <MockWindow
        url={ADDRESSES[step]!.replace('{slug}', brief.slug)}
        className={styles.window}
      >
        <div className={styles.view} data-step={step}>
          <div
            className={styles.mini}
            inert={step !== LIVE}
            style={
              {
                '--page': bg,
                '--page-text': fg,
                '--page-button': button,
                '--page-button-text': buttonText,
              } as React.CSSProperties
            }
          >
            <div className={cn(styles.copy, 'self-center')}>
              <p className="mb-2.5 font-display text-[clamp(1.6875rem,3.3vw,2.625rem)]/[1.04] tracking-[-0.01em]">
                <span>{brief.heading}</span>
              </p>
              <p className="mb-4.5 text-ui opacity-85">
                <span>{brief.subheading}</span>
              </p>
              <form className={styles.form} onSubmit={submit} noValidate>
                <Part name={brief.parts[1]} />
                <input
                  type="email"
                  placeholder="you@example.com"
                  aria-label="Email for the demo"
                  autoComplete="off"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-11 min-w-0 flex-[1_1_9.375rem] rounded-[0.625rem] bg-transparent px-3 text-base"
                />
                <button
                  type="submit"
                  className="h-11 flex-none rounded-[0.625rem] px-4.5 text-ui font-medium"
                >
                  {brief.cta}
                </button>
              </form>
              <p className="mt-2 min-h-5 text-sm" role="status">
                {message}
              </p>
            </div>
            <div className={styles.picture}>
              <Part name={brief.parts[0]} />
              <Art />
            </div>
            <div className={styles.facts}>
              <Part name={brief.parts[2]} />
              <ul className="grid grid-cols-3 gap-4 max-compact:gap-2.5">
                {brief.facts.map((fact) => (
                  <li key={fact}>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.sheet} inert={step !== 0}>
            {brief.questions.map(([label, answer]) => (
              <div key={label}>
                <b className="text-ui font-normal text-text-muted">{label}</b>
                <span className="font-display text-[1.375rem]/[1.25]">
                  {answer}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.learn} inert={step !== LEARN}>
            <h4 className="mb-4 font-display text-[1.625rem]/[1.2] font-normal">
              {brief.result.summary}
            </h4>
            {brief.result.funnel.map(([label, value]) => (
              <div key={label} className={cn(styles.bar, 'text-ui')}>
                <span>{label}</span>
                <span>
                  <i style={{ width: `${(value / top) * 100}%` }} />
                </span>
                <em className="text-right not-italic tabular-nums">
                  {value.toLocaleString('en-US')}
                </em>
              </div>
            ))}
            <div className="mt-5 mb-3 flex gap-2">
              {(['keep', 'drop'] as const).map((choice) => (
                <button
                  key={choice}
                  type="button"
                  aria-pressed={call === choice}
                  className={styles.decision}
                  onClick={() => setCall(choice)}
                >
                  {choice === 'keep' ? 'Keep it' : 'Drop it'}
                </button>
              ))}
            </div>
            <p className="max-w-[56ch] text-text-muted">{brief.result[call]}</p>
          </div>
        </div>

        <div className={styles.services} aria-live="polite">
          {SERVICES.map((service, i) => {
            const done = events[i];
            const state = done
              ? done.startsWith('Skipped')
                ? 'no'
                : 'ok'
              : step === LEARN
                ? 'ok'
                : undefined;
            return (
              <div
                key={service}
                data-state={state}
                className="text-caption/[1.4] text-text-muted"
              >
                <b className="text-sm font-medium text-text">{service}</b>
                <span>{done ?? idleStatus}</span>
              </div>
            );
          })}
        </div>
      </MockWindow>
    </div>
  );
}
