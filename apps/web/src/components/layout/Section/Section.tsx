import type { ComponentProps } from 'react';

import { Container } from '@/components/layout/Container';
import { cn } from '@/lib/cn';

import styles from './Section.module.scss';

interface RootProps extends ComponentProps<'section'> {
  as?: 'section' | 'footer';
  /** `secondary` renders an alternate surface band. */
  tone?: 'default' | 'secondary';
  /** Classes for the inner content column (e.g. a grid). */
  containerClassName?: string;
}

/**
 * Page region: renders `<section>` (or `<footer>`) with section rhythm and
 * wraps children in `Container`.
 *
 * @param as - Landmark element. Defaults to `section`.
 * @param tone - `secondary` draws an alternate surface band.
 * @param containerClassName - Classes for the inner column, e.g. a grid.
 */
function Root({
  as: Element = 'section',
  tone = 'default',
  className,
  containerClassName,
  children,
  ...props
}: RootProps) {
  return (
    <Element className={cn(styles.root, className)} data-tone={tone} {...props}>
      <Container className={containerClassName}>{children}</Container>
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

interface TitleProps extends ComponentProps<'h2'> {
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
 * Section heading. Visual size is independent of heading level.
 *
 * @param as - Heading level. Defaults to `h2`.
 * @param size - `display` (`prtfo-h1`) or `heading` (`prtfo-h2`, default).
 */
function Title({
  as: Heading = 'h2',
  size = 'heading',
  className,
  ...props
}: TitleProps) {
  return (
    <Heading
      className={cn(titleSizes[size], styles.title, className)}
      {...props}
    />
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
