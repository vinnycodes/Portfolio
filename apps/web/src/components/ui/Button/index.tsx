import type { ComponentProps } from 'react';

import { cn } from '@/lib/cn';

import styles from './Button.module.scss';

type Variant = 'solid' | 'outline' | 'ghost' | 'pill';

/** `outline` and `ghost` are icon buttons: give them an `aria-label`. */
interface VariantProps {
  variant?: Variant;
}

/**
 * Button look for elements that aren't a `Button`, e.g. a `next/link`.
 *
 * @see {@link ButtonLink} for plain links.
 */
export function buttonClasses(variant: Variant, className?: string) {
  return cn(
    // Text size: the pill takes the surrounding text (the design's
    // font: inherit); every other variant uses the 15px label.
    variant !== 'pill' && 'prtfo-label',
    variant === 'solid' && 'max-compact:text-sm',
    styles.root,
    styles[variant],
    className
  );
}

/** Button in one of the design's four styles. */
export function Button({
  variant = 'solid',
  type = 'button',
  className,
  ...props
}: VariantProps & ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, className)}
      {...props}
    />
  );
}

/** Link styled as a `Button`. */
export function ButtonLink({
  variant = 'solid',
  className,
  ...props
}: VariantProps & ComponentProps<'a'>) {
  return <a className={buttonClasses(variant, className)} {...props} />;
}
