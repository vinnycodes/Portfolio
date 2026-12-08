import type { ComponentProps } from 'react';

import { cn } from '@/lib/cn';

/** The design's three outlined pill sizes. */
const sizes = {
  /** Topic or technology (design: .tags span), 14px. */
  md: 'px-3 py-1.25 text-sm leading-normal',
  /** Status, e.g. "In progress" (design: .st), 13px muted. */
  sm: 'px-2.5 py-0.5 text-caption text-text-muted',
  /** Country code beside a visitor (design: .vtip .cc), 12px. */
  xs: 'px-2 py-px text-xs opacity-90',
} as const;

type Size = keyof typeof sizes;

/** Shared look: hairline border, fully rounded. */
function classes(size: Size, className?: string) {
  return cn(
    'inline-block rounded-full border border-border',
    sizes[size],
    className
  );
}

type TagProps<T extends 'span' | 'li'> = ComponentProps<T> & {
  as?: T;
  size?: Size;
};

/**
 * Outlined pill for a status, topic or code. Renders a `span` (or `li`
 * inside a list).
 *
 * @param as - `span` (default) or `li`.
 * @param size - `md` (default), `sm` or `xs`.
 */
export function Tag<T extends 'span' | 'li' = 'span'>({
  as,
  size = 'md',
  className,
  ...props
}: TagProps<T>) {
  const Element = (as ?? 'span') as 'span';
  return <Element className={classes(size, className)} {...props} />;
}

/**
 * Tag that can be pressed (design: .tags button): fills with the text
 * color on hover and while `aria-pressed` is true.
 */
export function TagButton({
  size = 'md',
  type = 'button',
  className,
  ...props
}: ComponentProps<'button'> & { size?: Size }) {
  return (
    <button
      type={type}
      className={classes(
        size,
        cn(
          'cursor-pointer hover:bg-text hover:text-canvas aria-pressed:bg-text aria-pressed:text-canvas',
          className
        )
      )}
      {...props}
    />
  );
}
