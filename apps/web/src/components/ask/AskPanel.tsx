'use client';

import {
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { cn } from '@/lib/cn';
import type { FaqContent } from '@/types/content';

import styles from './AskPanel.module.scss';
import motion from './motion.module.scss';
import type { Conversation } from './AskProvider';
import { AnswerText } from './AnswerText';
import { EmailVinny } from './EmailVinny';
import { SuggestedQuestions } from './SuggestedQuestions';

/** Milliseconds for a question to travel into the chat (design). */
const FLIGHT = 520;
/** Milliseconds for the window to shrink back into the button (design). */
const CLOSING = 420;

/**
 * The chat window (design: #ask): a greeting, the conversation, suggested
 * questions, a text box, and the AI note with "Email Vinny" ({@link
 * EmailVinny}, not in the design). It doesn't block the page behind it.
 *
 * A question travels from where it was asked (a suggestion or the text
 * box) to its place in the chat, and the chat scrolls so it sits at the
 * top while its answer is written in underneath. The suggestions sit under
 * the latest answer and are replaced once it's written. While an answer
 * is being written, Ask becomes Stop.
 *
 * It opens out of the chat button and shrinks back into it: four nested
 * clips slide apart from the button's corner while a gradient, the
 * button's colors, fades off it (design: #ask .cx1–.cx4, .sk). The page
 * outside it isn't covered.
 *
 * @param id - For the button's `aria-controls`.
 * @param open - False to shrink back into the button; `onClosed` follows.
 * @param button - The chat button, where it opens from.
 * @param onClose - Escape or the × button.
 * @param onClosed - It has shrunk back and can be removed.
 */
export function AskPanel({
  id,
  content,
  conversation: { log, suggestions, busy, ask, stop },
  open,
  button,
  onClose,
  onClosed,
}: {
  id: string;
  content: FaqContent;
  conversation: Conversation;
  open: boolean;
  button: RefObject<HTMLElement | null>;
  onClose: () => void;
  onClosed: () => void;
}) {
  const [draft, setDraft] = useState('');
  const panelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  /** Where the newest question was asked from, for its flight. */
  const fromRef = useRef<DOMRect>(null);
  /** Answers from before this window opened don't play again. */
  const [firstNew] = useState(log.length);

  // Open out of the button, or shrink back into it. The window is measured
  // while it's at full size, so the clips know how far to slide.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const from = button.current?.getBoundingClientRect();
    // Already open: React runs effects twice in development, and starting
    // again would cut the opening short.
    if (!panel || !from || (open && panel.hasAttribute('data-open'))) return;
    const to = panel.getBoundingClientRect();
    const px = (value: number) => `${Math.round(value)}px`;
    panel.style.setProperty('--tx', px(from.right - to.right));
    panel.style.setProperty('--ty', px(from.bottom - to.bottom));
    panel.style.setProperty('--dx', px(to.width - from.width));
    panel.style.setProperty('--dy', px(to.height - from.height));
    // Spelled out rather than calc()'d, so each clip has a value to start
    // its transition from.
    panel.style.setProperty('--back-x', px(from.width - to.width));
    panel.style.setProperty('--back-y', px(from.height - to.height));
    if (!open) {
      panel.removeAttribute('data-open');
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const timer = setTimeout(onClosed, still ? 0 : CLOSING);
      return () => clearTimeout(timer);
    }
    // Jump to the button without gliding there, then grow from it.
    // Each step needs its own style pass, or the browser merges them.
    panel.setAttribute('data-still', '');
    void panel.offsetWidth;
    panel.removeAttribute('data-still');
    void panel.offsetWidth;
    panel.setAttribute('data-open', '');
  }, [open, button, onClosed]);

  function send(question: string, from: HTMLElement) {
    if (busy || !question.trim()) return;
    fromRef.current = from.getBoundingClientRect();
    ask(question);
  }

  // On touch screens, focusing the field would raise the keyboard over the
  // suggested questions, so the window takes focus instead.
  useEffect(() => {
    const target = matchMedia('(pointer: fine)').matches
      ? inputRef.current
      : panelRef.current;
    target?.focus({ preventScroll: true });
  }, []);

  /** Scrolls the chat to bring the newest question to its top. */
  function follow(behavior: ScrollBehavior) {
    const scroller = logRef.current;
    const turn = [...(scroller?.querySelectorAll('[data-turn]') ?? [])].at(-1);
    if (!scroller || !(turn instanceof HTMLElement)) return;
    const top = turn.offsetTop - scroller.offsetTop - 14;
    if (top > scroller.scrollTop) scroller.scrollTo({ top, behavior });
  }

  // A new question: fly it in from where it was asked, and bring it to the
  // top of the chat so the answer has room underneath.
  useLayoutEffect(() => {
    const question = [
      ...(logRef.current?.querySelectorAll('[data-turn]') ?? []),
    ].at(-1)?.firstElementChild;
    const from = fromRef.current;
    fromRef.current = null;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    follow(still ? 'instant' : 'smooth');
    if (!question || !from || still) return;
    const to = question.getBoundingClientRect();
    question.animate(
      [
        {
          transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)`,
          opacity: 0.2,
        },
        { opacity: 1, offset: 0.45 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: FLIGHT, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' }
    );
  }, [log.length]);

  // Until the question reaches the top, keep up with the answer as it grows.
  useEffect(() => {
    if (busy) follow('smooth');
  }, [log, busy]);

  return (
    <div
      ref={panelRef}
      id={id}
      role="dialog"
      aria-label={content.title}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        event.stopPropagation();
        onClose();
      }}
      className={styles.panel}
    >
      <div data-clip="1" className={styles.clip}>
        <div data-clip="2" className={styles.clip}>
          <div data-clip="3" className={styles.clip}>
            <div data-clip="4" className={styles.clip}>
              <span aria-hidden="true" className={styles.cover} />
              <div className="flex items-center justify-between border-b border-border py-2 pr-2 pl-4">
                <p className="font-semibold">{content.title}</p>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={onClose}
                  className="grid size-9 cursor-pointer place-items-center rounded-full text-lg"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>

              {/* Not a live region: the FAQ shows the same answers and is one, so
          screen readers would hear each twice. */}
              <div
                ref={logRef}
                className="flex min-h-0 flex-col gap-2.5 overflow-auto overscroll-contain px-4 py-3.5 text-ui"
              >
                <p>{content.greeting}</p>
                {log.map((item) => (
                  <div
                    key={item.id}
                    data-turn
                    className="flex flex-col gap-2.5"
                  >
                    <p className="self-end rounded-panel rounded-br-sm bg-violet/25 px-3 py-2">
                      {item.question}
                    </p>
                    <p className="whitespace-pre-wrap">
                      <AnswerText
                        text={item.answer}
                        pending={item.pending}
                        animate={item.id >= firstNew}
                      />
                    </p>
                  </div>
                ))}
                <SuggestedQuestions
                  // Next ones come in once the answer is written.
                  questions={busy ? [] : suggestions}
                  onAsk={send}
                  inputRef={inputRef}
                  className="flex flex-col gap-1.5 pt-1"
                  buttonClassName={cn('text-sm', styles.suggestion)}
                />
              </div>

              <form
                className="flex gap-2 border-t border-border px-4 pt-2.5 pb-3.5"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (busy) return stop();
                  if (!inputRef.current || !draft.trim()) return;
                  send(draft, inputRef.current);
                  setDraft('');
                }}
              >
                {/* 16px or more, or iOS zooms the page in on focus. */}
                <input
                  ref={inputRef}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Ask anything about my work"
                  autoComplete="off"
                  aria-label="Ask a question"
                  className="min-w-0 flex-1 rounded-media border border-border bg-transparent px-2.5 py-2 text-base"
                />
                <button
                  type="submit"
                  aria-label={busy ? 'Stop' : 'Ask'}
                  data-busy={busy || undefined}
                  className={cn(
                    'cursor-pointer rounded-media bg-violet-strong px-3.5 text-white',
                    motion.send
                  )}
                >
                  <span aria-hidden="true">Ask</span>
                  <span aria-hidden="true">Stop</span>
                </button>
              </form>
              <EmailVinny
                content={content}
                log={log}
                className="prtfo-meta -mt-1.5 px-4 pb-3"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
