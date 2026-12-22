'use client';

import { useEffect, useEffectEvent, useRef, useState } from 'react';

import { CollapseIcon, ExpandIcon } from '@/components/ui/Icon';
import { MockWindow } from '@/components/ui/MockWindow';
import { cn } from '@/lib/cn';

import {
  answeredSystems,
  idleSystems,
  LEARN,
  LEARNED,
  type NotesReport,
  QUESTIONS,
  SHIP,
  STEPS,
  SYSTEMS,
  type SystemState,
} from './brief';
import styles from './Brief.module.scss';
import { type NotesHandle, type NotesMode, StevensNotes } from './StevensNotes';

/** When the demo starts playing itself once in view, then between steps, in ms. */
const FIRST_STEP_MS = 4800;
const NEXT_STEP_MS = 3400;
/** Gap between each system picking up an answer, in ms. */
const SYSTEM_MS = 380;

/**
 * The Monday brief demo (design: #brief .steps and .mw4): StevensNotes
 * taken from Steven's note to a keep-or-drop call, in five steps. The
 * window shows the questions first, then StevensNotes as a wireframe,
 * with its parts named, live, and last a week of sample numbers. Under it,
 * each system picks up what the live demo does. It plays itself up to Ship
 * once it scrolls into view, until the visitor takes over. Nothing is sent.
 *
 * On Ship a button in the address bar opens the window full screen: the
 * Fullscreen API where there is one, otherwise (iPhone) a layer over the
 * page. Esc or the button closes it. Not in the design; added so the live
 * demo can be tried at full size.
 */
export function MondayBrief() {
  const [step, setStep] = useState(0);
  const [systems, setSystems] = useState<SystemState[]>(() => idleSystems(0));
  const [call, setCall] = useState<'keep' | 'drop'>('keep');
  const auto = useRef(true);
  const current = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const list = useRef<HTMLOListElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const notes = useRef<NotesHandle>(null);
  const shipped = useRef(false);
  const [full, setFull] = useState(false);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const go = (next: number) => {
    clearTimers();
    current.current = next;
    setStep(next);
    setSystems(idleSystems(next));
    // As in the design: a still while sketching and building, and the
    // demo asks its question by itself the first time it ships.
    if (next === 1 || next === 2) notes.current?.preview();
    if (next === SHIP && !shipped.current) {
      shipped.current = true;
      notes.current?.demo();
    }
    // On narrow screens the steps scroll sideways; keep this one in view.
    const ol = list.current;
    const li = ol?.children[next] as HTMLElement | undefined;
    if (ol && li && ol.scrollWidth > ol.clientWidth + 4)
      ol.scrollTo({
        left: li.offsetLeft - ol.offsetLeft - 24,
        behavior: 'smooth',
      });
  };

  /** Each system picks up what the demo did, one after another. */
  const report = (event: NotesReport) => {
    if (current.current !== SHIP) return;
    clearTimers();
    if (event.busy) {
      setSystems(
        SYSTEMS.map((_, i) => ({
          text: i ? 'Waiting' : 'Looking through the notes',
        }))
      );
      return;
    }
    answeredSystems(event).forEach((line, i) =>
      timers.current.push(
        setTimeout(
          () =>
            setSystems((now) => now.map((old, k) => (k === i ? line : old))),
          i * SYSTEM_MS
        )
      )
    );
  };

  const toggleFull = () => {
    if (full) {
      setFull(false);
      if (document.fullscreenElement) void document.exitFullscreen();
      return;
    }
    setFull(true);
    // If the browser refuses, the layer over the page stays as the fallback.
    if (document.fullscreenEnabled)
      windowRef.current?.requestFullscreen().catch(() => undefined);
  };

  // Closes when the browser leaves full screen (Esc, its own controls), or
  // on Esc when it's the layer over the page.
  useEffect(() => {
    if (!full) return;
    const onChange = () => {
      if (!document.fullscreenElement) setFull(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.fullscreenElement) setFull(false);
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [full]);

  const goOnItsOwn = useEffectEvent((next: number) => go(next));

  // Plays the steps up to Ship once the window is in view.
  useEffect(() => {
    const el = windowRef.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const advance = () => {
      if (!auto.current || current.current >= SHIP) return;
      goOnItsOwn(current.current + 1);
      if (current.current < SHIP) timer = setTimeout(advance, NEXT_STEP_MS);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || !auto.current)
          return;
        observer.disconnect();
        timer = setTimeout(advance, FIRST_STEP_MS);
      },
      { threshold: 0.45 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => clearTimers, []);

  const mode: NotesMode =
    step === 2 ? 'build' : step >= SHIP ? 'live' : 'sketch';
  const top = LEARNED.funnel[0][1];

  return (
    <>
      <ol ref={list} className={styles.steps}>
        {STEPS.map((item, i) => (
          <li key={item.name} data-past={i < step || undefined}>
            <button
              type="button"
              aria-current={i === step ? 'step' : undefined}
              onClick={() => {
                auto.current = false;
                go(i);
              }}
            >
              <b className="font-display text-[1.5625rem]/[1.2] font-normal">
                {item.name}
              </b>
              <span className="mt-1 text-sm/[1.4]">{item.text}</span>
            </button>
          </li>
        ))}
      </ol>

      <div ref={windowRef} className={full ? styles.full : undefined}>
        <MockWindow
          url={STEPS[step]!.url}
          action={
            step === SHIP ? (
              <button
                type="button"
                aria-label={full ? 'Exit full screen' : 'Full screen'}
                title={full ? 'Exit full screen' : 'Full screen'}
                className="flex cursor-pointer text-text-muted"
                onClick={toggleFull}
              >
                {full ? <CollapseIcon size={16} /> : <ExpandIcon size={16} />}
              </button>
            ) : null
          }
        >
          <div className={styles.view} data-step={step}>
            <div className={styles.notes}>
              <StevensNotes
                ref={notes}
                mode={mode}
                hidden={step === 0 || step === LEARN}
                onReport={report}
              />
            </div>

            <div className={styles.sheet} inert={step !== 0}>
              {QUESTIONS.map(([label, answer]) => (
                <div key={label}>
                  <b className="text-ui font-normal text-text-muted layout:text-base">
                    {label}
                  </b>
                  <span className="font-display text-[1.375rem]/[1.25] layout:text-[1.5625rem]">
                    {answer}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.learn} inert={step !== LEARN}>
              <h4 className="mb-4 font-display text-[1.625rem]/[1.2] font-normal layout:text-[2rem]">
                {LEARNED.question}
              </h4>
              {LEARNED.funnel.map(([label, value]) => (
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
                    className={cn(styles.decision, 'text-ui font-medium')}
                    onClick={() => setCall(choice)}
                  >
                    {choice === 'keep' ? 'Keep it' : 'Drop it'}
                  </button>
                ))}
              </div>
              <p className="max-w-[56ch] text-text-muted layout:text-lg">
                {LEARNED[call]}
              </p>
            </div>
          </div>

          <div className={styles.systems} aria-live="polite">
            {SYSTEMS.map((name, i) => (
              <div
                key={name}
                data-state={systems[i]?.state}
                className="text-caption/[1.4] text-text-muted"
              >
                <b className="text-sm font-medium text-text">{name}</b>
                <span>{systems[i]?.text}</span>
              </div>
            ))}
          </div>
        </MockWindow>
      </div>
    </>
  );
}
