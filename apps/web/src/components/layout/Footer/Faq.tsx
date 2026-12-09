'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import type { FaqContent } from '@/types/content';

interface Answered {
  id: number;
  question: string;
  answer: string;
}

/**
 * Footer FAQ (design: #faq): pick a suggested question or type one, and
 * the answer is added to the top of the log. Answers come from typed
 * content; a question that matches no entry gets the fallback reply.
 * The suggestions stay the same after each answer, as in the design.
 * The FAQ ends the page, so a new answer would land off screen: the log
 * keeps room for one, and scrolls it into view when that isn't enough.
 * The block reveals when it scrolls into view (design: #faq .si/.rv).
 */
export function Faq({ content }: { content: FaqContent }) {
  const titleId = useId();
  const [draft, setDraft] = useState('');
  const [log, setLog] = useState<readonly Answered[]>([]);
  const logRef = useRef<HTMLDivElement>(null);

  // `nearest` does nothing when the whole answer is already visible.
  useEffect(() => {
    if (!log.length) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    logRef.current?.firstElementChild?.scrollIntoView({
      block: 'nearest',
      behavior: still ? 'auto' : 'smooth',
    });
  }, [log]);

  function ask(raw: string) {
    const question = raw.trim();
    if (!question) return;
    const match = content.entries.find(
      (entry) => entry.question.toLowerCase() === question.toLowerCase()
    );
    setLog((previous) => [
      {
        id: previous.length,
        question,
        answer: match?.answer ?? content.fallback,
      },
      ...previous,
    ]);
    setDraft('');
  }

  return (
    <Reveal
      as="section"
      id="faq"
      aria-labelledby={titleId}
      className="mt-24 grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] gap-12 border-t border-border pt-14 max-layout:mt-16 max-layout:grid-cols-[minmax(0,1fr)] max-layout:gap-6"
    >
      <div>
        <RevealText as="p" className="prtfo-eyebrow" base={0} step={1}>
          {content.eyebrow}
        </RevealText>
        <RevealText
          as="h3"
          id={titleId}
          className="prtfo-feature mt-2.5 mb-3"
          base={1}
          step={1.2}
        >
          {content.title}
        </RevealText>
        <RevealText
          as="p"
          className="prtfo-description max-w-[30ch]"
          base={4}
          step={0.35}
        >
          {content.intro}
        </RevealText>
      </div>
      <div>
        <form
          data-reveal-block="3"
          className="flex min-w-0 gap-2 rounded-full border border-border bg-surface-solid py-1.5 pr-1.5 pl-5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus"
          onSubmit={(event) => {
            event.preventDefault();
            ask(draft);
          }}
        >
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask anything about my work"
            autoComplete="off"
            aria-label="Ask a question"
            className="min-w-0 flex-1 bg-transparent text-body outline-0"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-linear-135 from-violet to-pink px-5.5 py-3 font-semibold text-white"
          >
            Ask
          </button>
        </form>
        <ul
          data-reveal-block="5"
          className="mt-4 mb-2 flex flex-wrap gap-2"
          aria-label="Suggested questions"
        >
          {content.entries.map((entry) => (
            <li key={entry.question}>
              <button
                type="button"
                onClick={() => ask(entry.question)}
                className="cursor-pointer rounded-full border border-border px-3.5 py-2 text-sm transition-[background-color,transform] duration-250 hover:-translate-y-0.5 hover:bg-surface-solid"
              >
                {entry.question}
              </button>
            </li>
          ))}
        </ul>
        <div
          ref={logRef}
          data-reveal-block="7"
          aria-live="polite"
          className="min-h-38"
        >
          {log.map((item) => (
            <div
              key={item.id}
              className="animate-enter scroll-mb-6 border-t border-border py-5.5"
            >
              <p className="prtfo-question mb-2">{item.question}</p>
              <p className="leading-[1.6] whitespace-pre-wrap text-text-muted">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
