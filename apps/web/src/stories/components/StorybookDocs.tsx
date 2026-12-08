import type { ReactNode } from 'react';

import { Section } from '@/components/layout/Section';

interface StorybookPageProps {
  children: ReactNode;
  eyebrow?: string;
  title: string;
  introduction: string;
}

export function StorybookPage({
  children,
  eyebrow = 'Portfolio system',
  title,
  introduction,
}: StorybookPageProps) {
  return (
    <Section.Root as="main" wrapClassName="sb-page">
      <StorybookHeader
        eyebrow={eyebrow}
        title={title}
        introduction={introduction}
      />
      {children}
    </Section.Root>
  );
}

export function StorybookHeader({
  eyebrow,
  title,
  introduction,
}: Omit<StorybookPageProps, 'children'>) {
  return (
    <header className="sb-header">
      <p className="prtfo-eyebrow mb-4">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="prtfo-lead">{introduction}</p>
    </header>
  );
}

export function StorybookSection({
  children,
  title,
  description,
}: {
  children: ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <section className="sb-section">
      <div className="sb-section__heading">
        <h2 className="prtfo-h3">{title}</h2>
        {description ? (
          <p className="prtfo-description">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export interface TokenRow {
  name: string;
  value: string;
  purpose: string;
  swatch?: string;
}

export function TokenTable({ rows }: { rows: readonly TokenRow[] }) {
  return (
    <div className="sb-token-table" role="table" aria-label="Design tokens">
      <div
        className="sb-token-table__row sb-token-table__head prtfo-eyebrow"
        role="row"
      >
        <span role="columnheader">Token</span>
        <span role="columnheader">Value</span>
        <span role="columnheader">Purpose</span>
      </div>
      {rows.map((row) => (
        <div className="sb-token-table__row" role="row" key={row.name}>
          <span role="cell">
            {row.swatch ? (
              <i
                className="sb-token-table__swatch"
                style={{ background: row.swatch }}
                aria-hidden="true"
              />
            ) : null}
            <code>{row.name}</code>
          </span>
          <code role="cell">{row.value}</code>
          <span role="cell">{row.purpose}</span>
        </div>
      ))}
    </div>
  );
}

export function ComponentPreview({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <figure className="sb-preview">
      <figcaption className="prtfo-meta">{label}</figcaption>
      <div>{children}</div>
    </figure>
  );
}

export function UsageGuidelines({ items }: { items: readonly string[] }) {
  return (
    <ul className="sb-guidelines">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function AccessibilityNotes({ children }: { children: ReactNode }) {
  return (
    <aside className="sb-a11y">
      <strong>Accessibility standard</strong>
      <div className="prtfo-description">{children}</div>
    </aside>
  );
}

export function DoDont({
  doItems,
  dontItems,
}: {
  doItems: readonly string[];
  dontItems: readonly string[];
}) {
  return (
    <div className="sb-do-dont">
      <div>
        <strong>Do</strong>
        <UsageGuidelines items={doItems} />
      </div>
      <div>
        <strong>Don’t</strong>
        <UsageGuidelines items={dontItems} />
      </div>
    </div>
  );
}

export function ResponsivePreview({ children }: { children: ReactNode }) {
  return (
    <div className="sb-responsive">
      {[
        ['Mobile', '23.4375rem'],
        ['Compact boundary', '32.5rem'],
        ['Layout boundary', '51.25rem'],
        ['Content width', '70rem'],
      ].map(([label, width]) => (
        <figure key={label}>
          <figcaption className="prtfo-meta">
            {label} · {width}
          </figcaption>
          <div style={{ maxWidth: width }}>{children}</div>
        </figure>
      ))}
    </div>
  );
}
