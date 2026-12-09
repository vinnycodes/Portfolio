import { CaseStudyLink } from '@/components/case-study/CaseStudyLink';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { READING_HREF, bookHref } from '@/lib/routes';
import type { InspirationGroup, ReadingItem } from '@/types/content';

import styles from './Play.module.scss';

interface ListsProps {
  inspiration: readonly InspirationGroup[];
  reading: readonly ReadingItem[];
}

const heading = 'prtfo-subheading mb-3.5';
const item = 'border-b border-border py-2.75 text-base';

/**
 * Link lists and the "Current reads" card under the side projects
 * (design: .lists, .rd). The whole reads card opens the reading notes;
 * each book sits above that link and opens its own.
 */
export function Lists({ inspiration, reading }: ListsProps) {
  return (
    <div className="mt-22 grid grid-cols-[repeat(auto-fit,minmax(12.5rem,1fr))] gap-12">
      {inspiration.map((group) => (
        <div key={group.heading}>
          <h3 className={heading}>{group.heading}</h3>
          <ul>
            {group.items.map((link) => (
              <li key={link.href} className={item}>
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                  className="hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Card.Root
        interactive
        data-study-card
        className={cn('px-6 py-5.5', styles.reads)}
      >
        <Card.Badge className="mb-1.5 text-xs font-medium">
          Lessons inside
        </Card.Badge>
        <h3 className={heading}>Current reads</h3>
        <ul>
          {reading.map((book) => (
            <li
              key={book.title}
              data-study-card
              className={cn(
                item,
                'relative z-2 after:font-symbol',
                styles.read
              )}
            >
              <CaseStudyLink
                href={bookHref(book.slug)}
                className="before:absolute before:inset-0"
              >
                {book.title}
              </CaseStudyLink>
            </li>
          ))}
        </ul>
        <span className={cn('mt-3.5 inline-block text-sm', styles.more)}>
          Open all notes{' '}
          <span aria-hidden="true" className="font-symbol">
            ↗
          </span>
        </span>
        <CaseStudyLink
          href={READING_HREF}
          aria-label="Open all reading notes"
          className="absolute inset-0 z-1 rounded-card"
        />
      </Card.Root>
    </div>
  );
}
