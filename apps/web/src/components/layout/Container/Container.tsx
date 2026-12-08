import type { ComponentPropsWithoutRef, ElementType } from 'react';

import { cn } from '@/lib/cn';

import styles from './Container.module.scss';

type ContainerProps<T extends ElementType = 'div'> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

/**
 * Centered content column with the site max width and responsive gutters.
 * Every page region uses it so section edges line up.
 *
 * @param as - Element to render. Defaults to `div`.
 */
export function Container<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ContainerProps<T>) {
  const Element: ElementType = as ?? 'div';
  return <Element className={cn(styles.root, className)} {...props} />;
}
