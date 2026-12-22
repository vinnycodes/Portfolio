import type { ComponentProps } from 'react';

import type { FaqContent } from '@/types/content';

import type { Answered } from './AskProvider';

/** Keeps the link inside what mail apps accept from a `mailto:`. */
const MAX_ANSWER = 1200;

/**
 * A `mailto:` to Vinny, filled in with the latest question and the chat's
 * answer, so the visitor can send it as is or add to it.
 */
export function emailHref(email: string, last?: Answered): string {
  if (!last) {
    return `mailto:${email}?subject=${encodeURIComponent('A question for Vinny')}`;
  }
  const answer =
    last.answer.length > MAX_ANSWER
      ? `${last.answer.slice(0, MAX_ANSWER)}…`
      : last.answer;
  const subject = `Question from your site: ${last.question}`.slice(0, 120);
  const body = `My question:\n${last.question}\n\nThe chat answered:\n${answer}\n\n`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * The line under the chat: that answers are written by AI, and an "Email
 * Vinny" link for anything it can't answer (the bot points here). Shared by
 * the chat window and the footer FAQ.
 *
 * @param log - The conversation; the latest finished answer fills the email.
 * @see docs/plans/ask-vinny-plan.md, steps 5 and 6
 */
export function EmailVinny({
  content,
  log,
  ...props
}: Omit<ComponentProps<'p'>, 'content'> & {
  content: FaqContent;
  log: readonly Answered[];
}) {
  const last = log.findLast(({ pending }) => !pending);
  return (
    <p {...props}>
      {content.disclosure}{' '}
      <a
        href={emailHref(content.email, last)}
        className="font-medium text-text underline underline-offset-2"
      >
        Email Vinny
      </a>
    </p>
  );
}
