import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function ActionLink({
  children,
  className,
  size = 'medium',
  variant = 'primary',
  ...props
}: ActionLinkProps) {
  const classes = [
    'action-control',
    `action-control--${size}`,
    `action-control--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <a className={classes} {...props}>
      {children}
    </a>
  );
}
