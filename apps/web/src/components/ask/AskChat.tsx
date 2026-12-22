'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';

import { SparkIcon } from '@/components/ui/Icon';
import { onShowStevensNotes } from '@/lib/show-stevens-notes';
import { cn } from '@/lib/cn';
import type { FaqContent } from '@/types/content';

import styles from './AskChat.module.scss';
import { AskPanel } from './AskPanel';
import { useConversation } from './AskProvider';
import { flyToButton, flyToFaq } from './flight';

/** Share of the FAQ that must be on screen before the button joins it. */
const FAQ_SHARE = 0.2;

interface Placement {
  at: 'corner' | 'faq';
  /** On the way there; the button shows only once it lands. */
  flying: boolean;
}

/**
 * Floating chat button (design: #askb). It opens the chat window, which
 * grows out of it and shrinks back into it, and as
 * the footer FAQ scrolls into view it flies over and becomes it. Once the
 * FAQ is off screen again, it flies back. Under reduced motion they swap.
 *
 * Renders nothing until it has found the FAQ (`#faq`), so it never shows
 * without JavaScript.
 *
 * @see {@link AskPanel} for the chat window.
 * @see components/ask/flight.ts for the animation.
 */
export function AskChat({ content }: { content: FaqContent }) {
  const conversation = useConversation(content);
  const panelId = useId();
  const [placement, setPlacement] = useState<Placement | null>(null);
  const [open, setOpen] = useState(false);
  /** The window is on screen: open, or shrinking back into the button. */
  const [shown, setShown] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);

  // Out of the way of the Monday brief when "Show me StevensNotes" goes there.
  useEffect(() => onShowStevensNotes(() => setOpen(false)), []);

  useEffect(() => {
    const faq = document.getElementById('faq');
    if (!faq) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        const arriving =
          entry.isIntersecting &&
          (entry.intersectionRatio >= FAQ_SHARE ||
            // A long conversation may never fit that much of it on screen.
            entry.intersectionRect.height >= innerHeight / 2);
        if (arriving) setOpen(false);

        setPlacement((previous) => {
          // In between, stay put: small scrolls shouldn't set it off.
          if (entry.isIntersecting && !arriving) {
            return previous ?? { at: 'corner', flying: false };
          }
          const at = arriving ? 'faq' : 'corner';
          if (previous?.at === at) return previous;
          return { at, flying: previous !== null && !still };
        });
      },
      { threshold: [0, 0.1, FAQ_SHARE, 0.4] }
    );
    observer.observe(faq);
    return () => observer.disconnect();
  }, []);

  const onClosed = useCallback(() => setShown(false), []);

  useEffect(() => {
    const blob = blobRef.current;
    const button = buttonRef.current;
    const faq = document.getElementById('faq');
    if (!placement?.flying || !blob || !button || !faq) return;

    const { at } = placement;
    // Scrolling back partway stops this one; the next starts from there.
    return (at === 'faq' ? flyToFaq : flyToButton)({
      blob,
      button,
      faq,
      onEnd: () => setPlacement({ at, flying: false }),
    });
  }, [placement]);

  if (!placement) return null;

  const landed = placement.at === 'corner' && !placement.flying;
  // Set while rendering (not in an effect) so the window mounts with it.
  if (open && landed && !shown) setShown(true);
  // Leaving for the FAQ: no button to shrink into.
  if (!landed && shown) setShown(false);
  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen(!open)}
        className={cn(
          'bg-linear-135 from-violet to-pink font-semibold text-white',
          !landed && 'invisible',
          styles.button
        )}
      >
        <SparkIcon />
        <span className={styles.label}>{content.title}</span>
      </button>
      {shown && landed ? (
        <AskPanel
          id={panelId}
          content={content}
          conversation={conversation}
          open={open}
          button={buttonRef}
          onClose={() => {
            setOpen(false);
            buttonRef.current?.focus();
          }}
          onClosed={onClosed}
        />
      ) : null}
      <div
        ref={blobRef}
        hidden
        aria-hidden="true"
        className="pointer-events-none fixed z-62 rounded-[1.75rem] bg-linear-135 from-violet to-pink"
      />
    </>
  );
}
