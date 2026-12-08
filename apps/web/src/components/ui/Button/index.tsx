import type { ComponentProps } from 'react';

import { cn } from '@/lib/cn';

import styles from './Button.module.scss';

type Variant = 'solid' | 'outline' | 'ghost';

/** `outline` and `ghost` are icon buttons: give them an `aria-label`. */
interface VariantProps {
  variant?: Variant;
}

function classes(variant: Variant, className?: string) {
  return cn(
    'prtfo-label',
    variant === 'solid' && 'max-compact:text-sm',
    styles.root,
    styles[variant],
    className
  );
}

/** Button in one of the design's three styles. */
export function Button({
  variant = 'solid',
  type = 'button',
  className,
  ...props
}: VariantProps & ComponentProps<'button'>) {
  return (
    <button type={type} className={classes(variant, className)} {...props} />
  );
}

/** Link styled as a `Button`. */
export function ButtonLink({
  variant = 'solid',
  className,
  ...props
}: VariantProps & ComponentProps<'a'>) {
  return <a className={classes(variant, className)} {...props} />;
}
