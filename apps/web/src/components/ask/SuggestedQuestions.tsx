import type { ComponentProps, RefObject } from 'react';

/**
 * Questions to pick from. A picked one goes away, so focus moves to the
 * next (or the text box after the last) instead of being lost with it.
 * Renders nothing when there are none left.
 *
 * @param inputRef - The text box beside it.
 * @param buttonClassName - Look of each question.
 */
export function SuggestedQuestions({
  questions,
  onAsk,
  inputRef,
  buttonClassName,
  ...props
}: Omit<ComponentProps<'ul'>, 'children'> & {
  questions: readonly string[];
  onAsk: (question: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  buttonClassName: string;
}) {
  if (!questions.length) return null;
  return (
    <ul aria-label="Suggested questions" {...props}>
      {questions.map((question) => (
        <li key={question}>
          <button
            type="button"
            className={buttonClassName}
            onClick={(event) => {
              const item = event.currentTarget.parentElement;
              const next =
                item?.nextElementSibling ?? item?.previousElementSibling;
              const target = next?.querySelector('button') ?? inputRef.current;
              target?.focus({ preventScroll: true });
              onAsk(question);
            }}
          >
            {question}
          </button>
        </li>
      ))}
    </ul>
  );
}
