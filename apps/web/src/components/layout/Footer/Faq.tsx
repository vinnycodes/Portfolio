'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

import { AnswerText } from '@/components/ask/AnswerText';
import { useConversation } from '@/components/ask/AskProvider';
import { EmailVinny } from '@/components/ask/EmailVinny';
import motion from '@/components/ask/motion.module.scss';
import { SuggestedQuestions } from '@/components/ask/SuggestedQuestions';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { cn } from '@/lib/cn';
import { SHOW_STEVENS_NOTES } from '@/lib/show-stevens-notes';
import type { FaqContent } from '@/types/content';

import styles from './Faq.module.scss';

/**
 * Footer FAQ (design: #faq): pick a suggested question or type one, and
 * the answer is added to the top of the log. The conversation is the chat
 * window's too (see {@link useConversation}).
 * A suggested question goes away once asked (the design keeps them all).
 * The FAQ ends the page, so a new answer would land off screen: the log
 * keeps room for one, and scrolls it into view when that isn't enough.
 * When a new answer is added, the older ones glide down to make room, and
 * while it's being written Ask becomes Stop.
 * Under the box, {@link EmailVinny} says answers are written by AI and
 * offers an email instead (not in the design).
 * The block reveals when it scrolls into view (design: #faq .si/.rv).
 */
export function Faq({ content }: { content: FaqContent }) {
  const titleId = useId();
  const [draft, setDraft] = useState('');
  const conversation = useConversation(content);
  const log = conversation.log.toReversed();
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  /** Asked here, not in the chat window: only then should the page move. */
  const askedHere = useRef(false);
  /** Where each answer sat at the last render, for them to glide from. */
  const tops = useRef(new Map<number, number>());

  // `nearest` does nothing when the whole answer is already visible.
  useEffect(() => {
    if (!askedHere.current) return;
    askedHere.current = false;
    logRef.current?.firstElementChild?.scrollIntoView({ block: 'nearest' });
  }, [conversation.log]);

  // Older answers glide from where they were to where the new one put them.
  useLayoutEffect(() => {
    const items = [...(logRef.current?.children ?? [])] as HTMLElement[];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const item of items) {
      const id = Number(item.dataset.id);
      const before = tops.current.get(id);
      if (before !== undefined && before !== item.offsetTop && !still) {
        item.animate(
          [
            { transform: `translateY(${before - item.offsetTop}px)` },
            { transform: 'none' },
          ],
          { duration: 520, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' }
        );
      }
    }
    tops.current = new Map(
      items.map((item) => [Number(item.dataset.id), item.offsetTop])
    );
  }, [conversation.log.length]);

  function ask(question: string) {
    if (!question.trim() || conversation.busy) return;
    // "Show me StevensNotes" adds no answer, so there'd be nothing to scroll to.
    askedHere.current = question !== SHOW_STEVENS_NOTES;
    conversation.ask(question);
    setDraft('');
  }

  return (
    <Reveal
      as="section"
      id="faq"
      aria-labelledby={titleId}
      className={styles.root}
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
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault();
            if (conversation.busy) conversation.stop();
            else ask(draft);
          }}
        >
          <input
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask anything about my work"
            autoComplete="off"
            aria-label="Ask a question"
            className="min-w-0 flex-1 bg-transparent text-body outline-0"
          />
          <button
            type="submit"
            aria-label={conversation.busy ? 'Stop' : 'Ask'}
            data-busy={conversation.busy || undefined}
            className={cn(
              'cursor-pointer rounded-full bg-linear-135 from-violet to-pink px-5.5 py-3 font-semibold text-white',
              motion.send
            )}
          >
            <span aria-hidden="true">Ask</span>
            <span aria-hidden="true">Stop</span>
          </button>
        </form>
        <EmailVinny
          content={content}
          log={conversation.log}
          data-reveal-block="4"
          className="prtfo-meta mt-2.5 px-1"
        />
        <SuggestedQuestions
          questions={conversation.suggestions}
          onAsk={ask}
          inputRef={inputRef}
          data-reveal-block="5"
          className="mt-4 mb-2 flex flex-wrap gap-2"
          buttonClassName={cn('text-sm', styles.suggestion)}
        />
        <div
          ref={logRef}
          data-reveal-block="7"
          aria-live="polite"
          // Announce an answer once it's written, not word by word.
          aria-busy={conversation.busy}
          className="min-h-38"
        >
          {log.map((item) => (
            <div
              key={item.id}
              data-id={item.id}
              className="animate-enter scroll-mb-6 border-t border-border py-5.5"
            >
              <p className="prtfo-question mb-2">{item.question}</p>
              <p className="leading-[1.6] whitespace-pre-wrap text-text-muted">
                <AnswerText text={item.answer} pending={item.pending} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
