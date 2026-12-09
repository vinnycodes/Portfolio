import type { ComponentProps } from 'react';

import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { cn } from '@/lib/cn';

import styles from './Section.module.scss';

interface RootProps extends ComponentProps<'section'> {
  as?: 'header' | 'main' | 'section' | 'footer';
  /**
   * Classes for the inner width column. Defaults to a content section's
   * top rule and vertical space; pass your own to replace them.
   */
  wrapClassName?: string;
}

/**
 * Full-width page region with the design's centered `.wrap` column inside.
 * Content sections get the design's rule and spacing on the column (the
 * rule spans the content width, as in the design's main.wrap).
 *
 * @param as - Element to render. Defaults to `section`.
 * @param wrapClassName - Replaces the default rule and spacing, e.g. a grid.
 */
function Root({
  as: Element = 'section',
  className,
  wrapClassName = 'border-t border-border py-(--section-space)',
  children,
  ...props
}: RootProps) {
  return (
    <Element className={className} {...props}>
      <div className={cn(styles.wrap, wrapClassName)}>{children}</div>
    </Element>
  );
}
Root.displayName = 'Section.Root';

/**
 * Groups the eyebrow, title and lead in a vertical stack.
 */
function Header({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn(styles.header, className)} {...props} />;
}
Header.displayName = 'Section.Header';

/**
 * Short uppercase label above a title (`prtfo-eyebrow`).
 */
function Eyebrow({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('prtfo-eyebrow', className)} {...props} />;
}
Eyebrow.displayName = 'Section.Eyebrow';

interface TitleProps extends Omit<ComponentProps<'h2'>, 'ref'> {
  as?: 'h1' | 'h2' | 'h3';
  size?: 'display' | 'heading';
}

/**
 * Maps `Section.Title` sizes to typography roles.
 */
const titleSizes = {
  display: 'prtfo-h1',
  heading: 'prtfo-h2',
} as const;

/**
 * Section heading; its words rise in when it scrolls into view. Visual
 * size is independent of heading level.
 *
 * @param as - Heading level. Defaults to `h2`.
 * @param size - `display` (`prtfo-h1`) or `heading` (`prtfo-h2`, default).
 */
function Title({
  as = 'h2',
  size = 'heading',
  className,
  ...props
}: TitleProps) {
  return (
    <Reveal>
      <RevealText
        as={as}
        className={cn(titleSizes[size], styles.title, className)}
        {...props}
      />
    </Reveal>
  );
}
Title.displayName = 'Section.Title';

/**
 * Introductory paragraph under the title (`prtfo-lead`).
 */
function Lead({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('prtfo-lead', styles.lead, className)} {...props} />;
}
Lead.displayName = 'Section.Lead';

/**
 * Compound page region. See docs/decisions/007-compound-components.md.
 *
 * @example
 * <Section.Root id="work" aria-labelledby="work-title">
 *   <Section.Header>
 *     <Section.Eyebrow>Work</Section.Eyebrow>
 *     <Section.Title id="work-title">Selected work</Section.Title>
 *   </Section.Header>
 * </Section.Root>
 */
export const Section = { Root, Header, Eyebrow, Title, Lead };
