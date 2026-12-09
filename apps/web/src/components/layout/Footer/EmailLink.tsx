'use client';

import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';

import { CheckIcon, MailIcon } from '@/components/ui/Icon';
import { writeClipboard } from '@/lib/clipboard';
import { cn } from '@/lib/cn';

/**
 * Footer email icon that copies the address instead of opening the mail
 * app (design: `.links a.cp`). The icon turns into a check and a
 * "Copied email" tip shows under it for 1.4s.
 * It stays a real `mailto:` link, so it still works before hydration and
 * when the clipboard is blocked.
 *
 * @see {@link writeClipboard} for the copy fallbacks.
 * @see components/ui/ContactMenu/index.tsx for the header's copy button.
 */
export function EmailLink({
  email,
  className,
}: {
  email: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Clear a pending reset if the footer unmounts first.
  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function copy(event: MouseEvent<HTMLAnchorElement>) {
    // Let modified clicks (new window, etc.) through to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    if (!(await writeClipboard(email))) {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), 1400);
  }

  return (
    <a
      className={cn('relative', className)}
      href={`mailto:${email}`}
      aria-label={copied ? 'Copied email' : 'Copy email'}
      title="Copy email"
      onClick={copy}
    >
      {copied ? <CheckIcon size={18} /> : <MailIcon />}
      <span
        role="status"
        className={cn(
          'text-xs',
          copied
            ? 'pointer-events-none absolute top-[calc(100%+0.5rem)] left-1/2 z-5 -translate-x-1/2 rounded-lg bg-text px-2.5 py-1.25 whitespace-nowrap text-canvas'
            : 'sr-only'
        )}
      >
        {copied ? 'Copied email' : ''}
      </span>
    </a>
  );
}
