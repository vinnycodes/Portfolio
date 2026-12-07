import type { ReactNode } from 'react';

interface BentoCardProps {
  children?: ReactNode;
  description?: string;
  eyebrow?: string;
  footer?: ReactNode;
  id?: string;
  media?: ReactNode;
  span?: 'default' | 'wide' | 'tall';
  title: string;
  tone?: 'neutral' | 'blue' | 'warm' | 'cool';
}

export function BentoCard({
  children,
  description,
  eyebrow,
  footer,
  id,
  media,
  span = 'default',
  title,
  tone = 'neutral',
}: BentoCardProps) {
  return (
    <article
      id={id}
      className={`bento-card bento-card--${tone} bento-card--${span}`}
    >
      {media ? <div className="bento-card__media">{media}</div> : null}
      <header>
        {eyebrow ? <p>{eyebrow}</p> : null}
        <h2>{title}</h2>
        {description ? <span>{description}</span> : null}
      </header>
      {children ? <div className="bento-card__body">{children}</div> : null}
      {footer ? <footer>{footer}</footer> : null}
    </article>
  );
}
