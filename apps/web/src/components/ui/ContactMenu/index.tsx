'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { Button, ButtonLink } from '@/components/ui/Button';
import { CheckIcon, MailIcon, socialIcons } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import type { SocialLink } from '@/types/content';

import styles from './ContactMenu.module.scss';

/** Copies text; returns false when every copy method is blocked. */
async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.style.cssText = 'position:fixed;opacity:0';
    document.body.append(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    return ok;
  }
}

interface ContactMenuProps {
  email: string;
  socialLinks: readonly SocialLink[];
}

/**
 * "Let's work together" button revealing copy-email and social links.
 * Escape (returning focus to the button) or an outside click closes it.
 */
export function ContactMenu({ email, socialLinks }: ContactMenuProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus();
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // Clear a pending reset if the menu unmounts first.
  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function copyEmail() {
    // As in the design: Clipboard API, then the legacy copy command, then
    // the mail app if both are blocked.
    if (!(await writeClipboard(email))) {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      setCopied(false);
      setOpen(false);
    }, 1400);
  }

  return (
    <div ref={rootRef} className="relative">
      <Button
        ref={triggerRef}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        Let’s work together
      </Button>

      <div id={panelId} className={styles.panel} hidden={!open}>
        <div className={styles.copy}>
          <Button variant="ghost" aria-label="Copy email" onClick={copyEmail}>
            {copied ? <CheckIcon size={18} /> : <MailIcon />}
          </Button>
          <span
            role="status"
            className={cn('text-xs', copied ? styles.tooltip : 'sr-only')}
          >
            {copied ? 'Copied email' : ''}
          </span>
        </div>
        {socialLinks.map(({ platform, label, href }) => {
          const Icon = socialIcons[platform];
          return (
            <ButtonLink
              key={href}
              variant="ghost"
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
            >
              <Icon />
            </ButtonLink>
          );
        })}
      </div>
    </div>
  );
}
