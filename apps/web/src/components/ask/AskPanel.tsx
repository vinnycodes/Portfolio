'use client';

import { useEffect, useRef, useState } from 'react';

import type { FaqContent } from '@/types/content';

import type { Conversation } from './AskProvider';

/**
 * The chat window (design: #ask): a greeting, the conversation, suggested
 * questions and a text box. It doesn't block the page behind it.
 *
 * @param id - For the button's `aria-controls`.
 * @param onClose - Escape or the × button.
 */
export function AskPanel({
  id,
  content,
  conversation: { log, ask },
  onClose,
}: {
  id: string;
  content: FaqContent;
  conversation: Conversation;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState('');
  const panelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // On touch screens, focusing the field would raise the keyboard over the
  // suggested questions, so the window takes focus instead.
  useEffect(() => {
    const target = matchMedia('(pointer: fine)').matches
      ? inputRef.current
      : panelRef.current;
    target?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [log]);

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
      className="fixed right-4.5 bottom-18 z-61 flex max-h-[min(35rem,calc(100dvh-6.25rem))] w-[min(23.75rem,calc(100vw-2.25rem))] animate-enter flex-col overflow-hidden rounded-card border border-border bg-canvas shadow-[0_30px_80px_-20px_rgb(0_0_0/60%)] outline-0 motion-reduce:animate-none"
    >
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
          <div key={item.id} className="flex flex-col gap-2.5">
            <p className="self-end rounded-panel rounded-br-sm bg-violet/25 px-3 py-2">
              {item.question}
            </p>
            <p className="whitespace-pre-wrap">{item.answer}</p>
          </div>
        ))}
      </div>

      <ul
        className="flex flex-col gap-1.5 px-4 pb-2.5"
        aria-label="Suggested questions"
      >
        {content.entries.map(({ question }) => (
          <li key={question}>
            <button
              type="button"
              onClick={() => ask(question)}
              className="w-full cursor-pointer rounded-panel border border-border px-3 py-2 text-left text-sm hover:bg-violet/15"
            >
              {question}
            </button>
          </li>
        ))}
      </ul>

      <form
        className="flex gap-2 border-t border-border px-4 pt-2.5 pb-3.5"
        onSubmit={(event) => {
          event.preventDefault();
          ask(draft);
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
          className="cursor-pointer rounded-media bg-violet px-3.5 text-white"
        >
          Ask
        </button>
      </form>
    </div>
  );
}
