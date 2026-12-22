'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { AnswerText } from '@/components/ask/AnswerText';
import { useConversation } from '@/components/ask/AskProvider';
import { EmailVinny } from '@/components/ask/EmailVinny';
import { SuggestedQuestions } from '@/components/ask/SuggestedQuestions';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { cn } from '@/lib/cn';
import type { FaqContent } from '@/types/content';

import styles from './Faq.module.scss';

/**
 * Footer FAQ (design: #faq): pick a suggested question or type one, and
 * the answer is added to the top of the log. The conversation is the chat
 * window's too (see {@link useConversation}).
 * A suggested question goes away once asked (the design keeps them all).
 * The FAQ ends the page, so a new answer would land off screen: the log
 * keeps room for one, and scrolls it into view when that isn't enough.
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

  // `nearest` does nothing when the whole answer is already visible.
  useEffect(() => {
    if (!askedHere.current) return;
    askedHere.current = false;
    logRef.current?.firstElementChild?.scrollIntoView({ block: 'nearest' });
  }, [conversation.log]);

  function ask(question: string) {
    if (!question.trim()) return;
    askedHere.current = true;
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
            ask(draft);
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
            className="cursor-pointer rounded-full bg-linear-135 from-violet to-pink px-5.5 py-3 font-semibold text-white"
          >
            Ask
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
          aria-busy={conversation.log.some(({ pending }) => pending)}
          className="min-h-38"
        >
          {log.map((item) => (
            <div
              key={item.id}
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
