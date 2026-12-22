import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

import styles from './MockWindow.module.scss';

interface MockWindowProps {
  /** Text in the address bar. */
  url: ReactNode;
  className?: string;
  children: ReactNode;
}

/**
 * A browser window drawn around a demo (design: .mwin and its .lh bar):
 * three dots and an address, then the content.
 */
export function MockWindow({ url, className, children }: MockWindowProps) {
  return (
    <div className={cn(styles.window, className)}>
      <div className={styles.bar}>
        <i />
        <i />
        <i />
        <span className="ml-2 truncate text-caption text-text-muted">
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}
