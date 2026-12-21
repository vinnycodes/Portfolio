'use client';

import { useSyncExternalStore } from 'react';

import {
  setShortcuts,
  shortcutsEnabled,
  subscribeShortcuts,
} from '@/lib/shortcuts';

/**
 * Turns the nav's single-key shortcuts off and on. Not in the design:
 * accessibility guidelines ask for it (WCAG 2.1.4), because voice control
 * can press single keys by accident. Hidden where the nav and its key
 * hints are, since the shortcuts are off there.
 *
 * @see components/layout/Header/HeaderNav.tsx for the shortcuts.
 */
export function ShortcutsToggle() {
  const on = useSyncExternalStore(
    subscribeShortcuts,
    shortcutsEnabled,
    () => true
  );
  return (
    <button
      type="button"
      onClick={() => setShortcuts(!on)}
      className="cursor-pointer text-sm text-text-muted underline max-layout:hidden"
    >
      Turn {on ? 'off' : 'on'} keyboard shortcuts
    </button>
  );
}
