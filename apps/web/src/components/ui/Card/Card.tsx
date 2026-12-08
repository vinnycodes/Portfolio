import type { ComponentProps } from 'react';

import { cn } from '@/lib/cn';

import styles from './Card.module.scss';

interface RootProps extends ComponentProps<'article'> {
  /** `wide` spans two grid columns from the layout breakpoint up. */
  span?: 'default' | 'wide';
}

/**
 * Card surface: an `<article>` that stacks its parts.
 *
 * @param span - `wide` spans two grid columns from the layout breakpoint up.
 */
function Root({ span = 'default', className, ...props }: RootProps) {
  return (
    <article
      className={cn(styles.root, className)}
      data-span={span}
      {...props}
    />
  );
}
Root.displayName = 'Card.Root';

/**
 * Rounded, clipped slot for an image or illustration. Place first.
 */
function Media({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn(styles.media, className)} {...props} />;
}
Media.displayName = 'Card.Media';

/**
 * Groups the badge and title.
 */
function Header({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn(styles.header, className)} {...props} />;
}
Header.displayName = 'Card.Header';

/**
 * Outlined status pill, e.g. "Live" (`prtfo-meta`).
 */
function Badge({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span className={cn('prtfo-meta', styles.badge, className)} {...props} />
  );
}
Badge.displayName = 'Card.Badge';

interface TitleProps extends ComponentProps<'h3'> {
  as?: 'h2' | 'h3' | 'h4';
}

/**
 * Card heading (`prtfo-h3`).
 *
 * @param as - Heading level. Defaults to `h3`.
 */
function Title({ as: Heading = 'h3', className, ...props }: TitleProps) {
  return <Heading className={cn('prtfo-h3', className)} {...props} />;
}
Title.displayName = 'Card.Title';

/**
 * Supporting copy (`prtfo-description`).
 */
function Description({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('prtfo-description', className)} {...props} />;
}
Description.displayName = 'Card.Description';

/**
 * List of `Card.Tag` items. Give it an `aria-label`.
 */
function Tags({ className, ...props }: ComponentProps<'ul'>) {
  return <ul className={cn(styles.tags, className)} {...props} />;
}
Tags.displayName = 'Card.Tags';

/**
 * Outlined pill for a technology or topic (`prtfo-label`).
 */
function Tag({ className, ...props }: ComponentProps<'li'>) {
  return <li className={cn('prtfo-label', styles.tag, className)} {...props} />;
}
Tag.displayName = 'Card.Tag';

/**
 * Actions or links, pinned to the bottom of the card.
 */
function Footer({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn(styles.footer, className)} {...props} />;
}
Footer.displayName = 'Card.Footer';

/**
 * Compound content card. Server Component; every part is optional except
 * `Root`. See docs/decisions/007-compound-components.md.
 *
 * @example
 * <Card.Root span="wide">
 *   <Card.Header>
 *     <Card.Badge>Live</Card.Badge>
 *     <Card.Title>Project</Card.Title>
 *   </Card.Header>
 *   <Card.Description>Summary.</Card.Description>
 * </Card.Root>
 */
export const Card = {
  Root,
  Media,
  Header,
  Badge,
  Title,
  Description,
  Tags,
  Tag,
  Footer,
};
