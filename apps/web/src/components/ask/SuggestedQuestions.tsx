'use client';

import { useLayoutEffect, useRef } from 'react';
import type { ComponentProps, CSSProperties, RefObject } from 'react';

import { cn } from '@/lib/cn';

import styles from './motion.module.scss';

/** Milliseconds until the last word of an answer has faded in. */
function wordsLeft() {
  let left = 0;
  for (const animation of document.getAnimations()) {
    const target = (animation.effect as KeyframeEffect | null)?.target;
    if (!target?.classList.contains(styles.word)) continue;
    const { endTime, localTime } = animation.effect!.getComputedTiming();
    left = Math.max(left, Number(endTime) - Number(localTime ?? 0));
  }
  return left;
}

/**
 * Questions to pick from. New ones rise in one after another, after the
 * answer they follow has finished fading in (design: #ask .sg button).
 * A picked one goes away, so focus moves to the next (or the text box
 * after the last) instead of being lost with it. Renders nothing when
 * there are none left.
 *
 * @param inputRef - The text box beside it.
 * @param buttonClassName - Look of each question.
 */
export function SuggestedQuestions({
  questions,
  onAsk,
  inputRef,
  buttonClassName,
  className,
  ...props
}: Omit<ComponentProps<'ul'>, 'children'> & {
  questions: readonly string[];
  onAsk: (question: string, from: HTMLElement) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  buttonClassName: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);

  // After every layout effect, so the answer's last words are on the page.
  useLayoutEffect(() => {
    queueMicrotask(() =>
      listRef.current?.style.setProperty('--wait', `${wordsLeft()}ms`)
    );
  }, [questions]);

  if (!questions.length) return null;
  return (
    <ul
      ref={listRef}
      aria-label="Suggested questions"
      className={cn(styles.rise, className)}
      {...props}
    >
      {questions.map((question, index) => (
        <li key={question} style={{ '--i': index } as CSSProperties}>
          <button
            type="button"
            className={buttonClassName}
            onClick={(event) => {
              const button = event.currentTarget;
              const item = button.parentElement;
              const next =
                item?.nextElementSibling ?? item?.previousElementSibling;
              const target = next?.querySelector('button') ?? inputRef.current;
              onAsk(question, button);
              target?.focus({ preventScroll: true });
            }}
          >
            {question}
          </button>
        </li>
      ))}
    </ul>
  );
}
