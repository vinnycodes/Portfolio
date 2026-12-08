import type { ComponentProps } from 'react';

import type { TimelineEntry } from '@/types/content';

interface TimelineProps extends ComponentProps<'ul'> {
  entries: readonly TimelineEntry[];
}

/**
 * Ruled list of roles or awards (design: .rows): name and detail on the
 * left, period on the right. Rows nudge right on hover.
 */
export function Timeline({ entries, className, ...props }: TimelineProps) {
  return (
    <ul className={className} {...props}>
      {entries.map((entry) => (
        <li
          key={`${entry.title}-${entry.subtitle}`}
          className="flex items-baseline justify-between gap-5 border-t border-border py-4 transition-[padding] duration-250 last:border-b hover:pl-2"
        >
          <div>
            <b className="block font-medium">{entry.title}</b>
            <span className="text-ui text-text-muted">{entry.subtitle}</span>
          </div>
          <time className="text-ui whitespace-nowrap text-text-muted">
            {entry.period}
          </time>
        </li>
      ))}
    </ul>
  );
}
