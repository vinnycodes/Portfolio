import type { ComponentProps } from 'react';

import { Tag as Pill } from '@/components/ui/Tag';
import { cn } from '@/lib/cn';

import styles from './Card.module.scss';

interface RootProps extends ComponentProps<'article'> {
  /** `wide` spans two grid columns from the layout breakpoint up. */
  span?: 'default' | 'wide';
  /**
   * Lifts with a violet shadow on hover and shows `Card.Open` filled
   * (design: .sp[data-cx]). Visual only: put a link over the card to make
   * it open something (see components/sections/Play).
   */
  interactive?: boolean;
}

/**
 * Card surface (design: .sp, .rd): bordered, 18px radius, 28px padding.
 *
 * @param span - `wide` spans two columns from the layout breakpoint up.
 * @param interactive - Hover lift and shadow.
 */
function Root({
  span = 'default',
  interactive = false,
  className,
  ...props
}: RootProps) {
  return (
    <article
      className={cn(
        'rounded-card border border-border bg-surface-solid p-7',
        span === 'wide' && 'layout:col-span-2',
        interactive && styles.interactive,
        className
      )}
      {...props}
    />
  );
}
Root.displayName = 'Card.Root';

/**
 * Illustration or image slot (design: .viz): full width, up to 190px tall,
 * 10px radius.
 */
function Media({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'mb-1.5 overflow-hidden rounded-media [&>*]:block [&>*]:max-h-[11.875rem] [&>*]:w-full',
        className
      )}
      {...props}
    />
  );
}
Media.displayName = 'Card.Media';

/**
 * Status pill above the title, e.g. "In progress".
 */
function Badge(props: ComponentProps<'span'>) {
  return <Pill size="sm" {...props} />;
}
Badge.displayName = 'Card.Badge';

interface TitleProps extends ComponentProps<'h3'> {
  as?: 'h2' | 'h3' | 'h4';
}

/**
 * Card heading (`prtfo-h3`, 30px serif).
 *
 * @param as - Heading level. Defaults to `h3`.
 */
function Title({ as: Heading = 'h3', className, ...props }: TitleProps) {
  return (
    <Heading className={cn('prtfo-h3 mt-2.5 mb-1.5', className)} {...props} />
  );
}
Title.displayName = 'Card.Title';

/**
 * Supporting copy (`prtfo-description`).
 */
function Description({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('prtfo-description mb-4', className)} {...props} />;
}
Description.displayName = 'Card.Description';

/**
 * List of `Card.Tag` items. Give it an `aria-label`.
 */
function Tags({ className, ...props }: ComponentProps<'ul'>) {
  return <ul className={cn('flex flex-wrap gap-2', className)} {...props} />;
}
Tags.displayName = 'Card.Tags';

/**
 * Topic or technology pill.
 */
function Tag(props: ComponentProps<'li'>) {
  return <Pill as="li" {...props} />;
}
Tag.displayName = 'Card.Tag';

/**
 * "Open ↗" pill in the bottom-right corner of an `interactive` card.
 * Decorative; the link covering the card is the control.
 */
function Open({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'absolute right-4 bottom-4 rounded-full border border-border px-3 py-1.5 text-caption font-medium',
        styles.open,
        className
      )}
      {...props}
    >
      Open <span className="font-symbol">↗</span>
    </span>
  );
}
Open.displayName = 'Card.Open';

/**
 * Compound content card. Server Component; every part is optional except
 * `Root`. See docs/decisions/007-compound-components.md.
 *
 * @example
 * <Card.Root interactive>
 *   <Card.Badge>In progress</Card.Badge>
 *   <Card.Title>Project</Card.Title>
 *   <Card.Description>Summary.</Card.Description>
 *   <Card.Open />
 * </Card.Root>
 */
export const Card = {
  Root,
  Media,
  Badge,
  Title,
  Description,
  Tags,
  Tag,
  Open,
};
