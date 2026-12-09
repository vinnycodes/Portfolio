import Image from 'next/image';
import type { CSSProperties } from 'react';

import { PixelArt } from '@/components/sections/Play/PixelArt';
import { ProjectShot, focal } from '@/components/sections/Work/ProjectShot';
import { Tag } from '@/components/ui/Tag';
import type { CaseStudyContent } from '@/data/case-studies';
import { cn } from '@/lib/cn';
import { bookHref } from '@/lib/routes';
import type { CaseStudySection } from '@/types/content';

import { CaseStudyLink } from './CaseStudyLink';

/**
 * Marks a block that rises in as the overlay opens, `order` steps after
 * the first. Capped so every block finishes by the end of the transition.
 *
 * @see components/case-study/CaseStudyProvider.module.scss
 */
function rise(order: number) {
  return {
    'data-rise': '',
    style: { '--i': Math.min(order, 5) } as CSSProperties,
  };
}

/** Image, pixel-art scene or initial beside the title (design: .cxv). */
function Media({ study }: { study: CaseStudyContent }) {
  const { media, title } = study;
  if (!media) return null;
  return (
    <div
      data-study-target
      className={cn(
        'grid aspect-4/3 grid-rows-[minmax(0,1fr)] place-items-center overflow-hidden rounded-[1.25rem] p-4.5 max-layout:order-first max-layout:aspect-16/10',
        media.kind === 'initial'
          ? 'bg-[linear-gradient(135deg,var(--color-violet),var(--color-pink)_55%,var(--color-amber))] text-white'
          : 'bg-[rgb(127_127_127/14%)] [&_svg]:w-full'
      )}
    >
      {media.kind === 'image' ? (
        <Image
          src={media.image.src}
          alt={media.image.alt}
          width={media.image.width}
          height={media.image.height}
          sizes="(max-width: 51.25rem) 100vw, 40rem"
          loading="eager"
          // Cropped like the card's, so the flying image lands without a jump.
          className={cn(
            'size-full rounded-media object-cover shadow-[0_10px_30px_-12px_rgb(0_0_0/40%)]',
            focal[media.image.focalPoint ?? 'center']
          )}
        />
      ) : media.kind === 'scene' ? (
        <PixelArt scene={media.scene} />
      ) : (
        <span
          aria-hidden="true"
          className="font-display text-[clamp(3.75rem,12vw,8.75rem)] leading-none"
        >
          {title.charAt(0)}
        </span>
      )}
    </div>
  );
}

/** Body of one section, under its heading. */
function SectionBody({ section }: { section: CaseStudySection }) {
  if (section.type === 'narrative') {
    return section.body.map((text) => (
      <p key={text} className="my-4 leading-[1.65]">
        {text}
      </p>
    ));
  }
  if (section.type === 'list') {
    return (
      <ul className="my-1.5 list-disc pl-5 leading-[1.65]">
        {section.items.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    );
  }
  if (section.type === 'metrics') {
    return (
      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5">
        {section.items.map(({ label, value }) => (
          <div key={label} className="contents">
            <dt className="text-text-muted">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return <Gallery images={section.images} />;
}

/** Screenshot grid; the first spans both columns (design: .cxr). */
function Gallery({ images }: { images: CaseStudyContent['gallery'] }) {
  return (
    <div className="grid grid-cols-2 gap-3.5">
      {images.map((image, i) => (
        <ProjectShot key={i} image={image} wide={i === 0} />
      ))}
    </div>
  );
}

/**
 * A case study's content (design: .cxw): title and details beside its
 * media, then sections, screenshots, or books. With neither media nor
 * books (a book's notes) it is a narrower single column (design: #cb). The same markup fills
 * the overlay and the standalone page.
 *
 * @param as - Title level: `h1` on its own page, `h2` in the overlay.
 */
export function CaseStudy({
  study,
  as: Heading = 'h2',
}: {
  study: CaseStudyContent;
  as?: 'h1' | 'h2';
}) {
  // One level below the title, so no page skips a heading level.
  const Subheading = Heading === 'h1' ? 'h2' : 'h3';

  const narrow = !study.media && !study.books;

  return (
    <div
      className={cn(
        'mx-auto px-6 pt-22.5 pb-20',
        narrow ? 'max-w-205' : 'max-w-245'
      )}
    >
      <header
        className={cn(
          'mb-2.5',
          !narrow &&
            'grid grid-cols-[1.1fr_1fr] items-center gap-10 max-layout:grid-cols-1 max-layout:gap-5'
        )}
      >
        <div>
          <p className="prtfo-eyebrow" {...rise(0)}>
            {study.eyebrow}
          </p>
          <Heading
            className="mt-2.5 mb-3 font-display text-[clamp(4.5rem,7vw,6.75rem)] leading-none font-normal"
            {...rise(1)}
          >
            {study.title}
          </Heading>
          <p className="prtfo-lead mb-7" {...rise(2)}>
            {study.intro}
          </p>
          {study.moreHref ? (
            <a
              href={study.moreHref}
              target="_blank"
              rel="noreferrer"
              className="underline"
              {...rise(3)}
            >
              Read more{' '}
              <span aria-hidden="true" className="font-symbol">
                ↗
              </span>
            </a>
          ) : null}
          {study.meta ? (
            <dl
              className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-ui"
              {...rise(3)}
            >
              {study.meta.map(({ label, value }) => (
                <div key={label} className="contents">
                  <dt className="text-text-muted">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {study.tags ? (
            <ul
              className="flex flex-wrap gap-2"
              aria-label="Technologies"
              {...rise(3)}
            >
              {study.tags.map((tag) => (
                <Tag as="li" key={tag}>
                  {tag}
                </Tag>
              ))}
            </ul>
          ) : null}
        </div>
        <Media study={study} />
      </header>

      {study.sections.map((section, i) => (
        <section key={section.heading} {...rise(i + 3)}>
          <Subheading className="mt-9 mb-2 font-sans text-caption font-semibold tracking-[0.08em] text-text-muted uppercase">
            {section.heading}
          </Subheading>
          <SectionBody section={section} />
        </section>
      ))}

      {study.books ? (
        <ul
          className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-3.5"
          {...rise(3)}
        >
          {study.books.map((book) => (
            <li
              key={book.slug}
              data-study-card
              className="relative rounded-card border border-border bg-surface-solid p-5.5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_-22px_rgb(124_92_255/60%)]"
            >
              <Tag size="sm">Book</Tag>
              <Subheading className="mt-2 mb-1.5 font-sans text-ui leading-body font-semibold">
                <CaseStudyLink
                  href={bookHref(book.slug)}
                  className="before:absolute before:inset-0 before:rounded-card"
                >
                  {book.title}
                </CaseStudyLink>
              </Subheading>
              {book.author ? (
                <p className="text-ui text-text-muted">{book.author}</p>
              ) : null}
              <p className="mt-1.5 text-ui">{book.note}</p>
              <ul className="mt-1.5 list-disc pl-5 text-ui">
                {book.lessons.slice(0, 2).map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
              <p aria-hidden="true" className="mt-3.5 text-sm text-text-muted">
                Open page <span className="font-symbol">↗</span>
              </p>
            </li>
          ))}
        </ul>
      ) : null}

      {study.gallery.length ? (
        <div className="mt-7" {...rise(5)}>
          <Gallery images={study.gallery} />
        </div>
      ) : null}
    </div>
  );
}
