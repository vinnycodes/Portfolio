import { CaseStudyLink } from '@/components/case-study/CaseStudyLink';
import { Card } from '@/components/ui/Card';
import { bookLink } from '@/data/case-studies';
import { cn } from '@/lib/cn';
import {
  INSPIRATION_HREF,
  NOTES_HREF,
  READING_HREF,
  noteHref,
} from '@/lib/routes';
import type {
  InspirationGroup,
  NoteItem,
  PortfolioContent,
  ReadingItem,
} from '@/types/content';

import styles from './Play.module.scss';

interface ListsProps {
  inspiration: readonly InspirationGroup[];
  notes: readonly NoteItem[];
  reading: readonly ReadingItem[];
  collections: PortfolioContent['collections'];
}

/** A row in a collection card; without `href` it is plain text. */
interface Row {
  label: string;
  href?: string;
  /** Opens in a new tab instead of a case study. */
  external?: boolean;
}

interface CollectionProps {
  title: string;
  href: string;
  /** The whole card's link, for screen readers. */
  label: string;
  rows: readonly Row[];
  badge?: string;
}

const item = 'border-b border-border py-2.75 text-base';

/** One row: its own link sits above the card's, so it opens first. */
function CollectionRow({ row }: { row: Row }) {
  if (!row.href) return <li className={item}>{row.label}</li>;
  const cover = 'before:absolute before:inset-0';
  return (
    <li
      data-study-card={row.external ? undefined : ''}
      className={cn(
        item,
        'relative z-2 after:font-symbol',
        styles.row,
        row.external && styles.out
      )}
    >
      {row.external ? (
        <a href={row.href} target="_blank" rel="noreferrer" className={cover}>
          {row.label}
        </a>
      ) : (
        <CaseStudyLink href={row.href} className={cover}>
          {row.label}
        </CaseStudyLink>
      )}
    </li>
  );
}

/**
 * A card that opens a Current page (design: .rd): a few of its rows, and
 * the whole card links to the page. Hidden when it has no rows.
 */
function Collection({ title, href, label, rows, badge }: CollectionProps) {
  if (!rows.length) return null;
  return (
    <Card.Root
      interactive
      data-study-card
      className={cn('px-6 py-5.5', styles.collection)}
    >
      {badge ? (
        <Card.Badge className="mb-1.5 text-xs font-medium">{badge}</Card.Badge>
      ) : null}
      <h3 className="prtfo-subheading mb-3.5">{title}</h3>
      <ul>
        {rows.map((row) => (
          <CollectionRow key={row.label} row={row} />
        ))}
      </ul>
      <span className={cn('mt-3.5 inline-block text-sm', styles.more)}>
        Open all{' '}
        <span aria-hidden="true" className="font-symbol">
          ↗
        </span>
      </span>
      <CaseStudyLink
        href={href}
        aria-label={label}
        className="absolute inset-0 z-1 rounded-card"
      />
    </Card.Root>
  );
}

/**
 * The cards under the side projects: Current inspiration, Current notes
 * and Current reads, each opening its page as a case study (see
 * {@link CaseStudyLink}). A book without notes links straight out.
 */
export function Lists({
  inspiration,
  notes,
  reading,
  collections,
}: ListsProps) {
  return (
    <div className="mt-22 grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-6">
      <Collection
        title={collections.inspiration.title}
        href={INSPIRATION_HREF}
        label="Open everything that inspires me"
        rows={inspiration.map((group) => ({ label: group.heading }))}
      />
      <Collection
        title={collections.notes.title}
        href={NOTES_HREF}
        label="Open all notes"
        rows={notes.map((note) => ({
          label: note.title,
          href: noteHref(note.slug),
        }))}
      />
      <Collection
        title={collections.reading.title}
        href={READING_HREF}
        label="Open all reading notes"
        badge="Lessons inside"
        rows={reading.map((book) => ({ label: book.title, ...bookLink(book) }))}
      />
    </div>
  );
}
