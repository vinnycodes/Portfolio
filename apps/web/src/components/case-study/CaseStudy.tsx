import Image from 'next/image';
import type { CSSProperties, ComponentProps } from 'react';

import { PixelArt } from '@/components/sections/Play/PixelArt';
import {
  ProjectScene,
  sceneCount,
} from '@/components/sections/Work/FlightStoryScenes';
import { HighlightArt } from '@/components/sections/Work/HighlightArt';
import { ProjectShot, focal } from '@/components/sections/Work/ProjectShot';
import { RichText } from '@/components/ui/RichText';
import { Tag } from '@/components/ui/Tag';
import type { CaseStudyContent, CaseStudyEntry } from '@/data/case-studies';
import { cn } from '@/lib/cn';
import type { CaseStudySection } from '@/types/content';

import styles from './CaseStudy.module.scss';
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

/**
 * Image, pixel-art scene (a side project's or a highlight's) or initial
 * beside the title (design: .cxv).
 */
function Media({ study }: { study: CaseStudyContent }) {
  const { media, title } = study;
  if (!media) return null;
  return (
    <div
      data-study-target
      className={cn(styles.media, media.kind === 'initial' && styles.initial)}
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
      ) : media.kind === 'highlight' ? (
        <HighlightArt scene={media.scene} />
      ) : media.kind === 'project-scene' ? (
        <ProjectScene set={media.set} index={0} />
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
    return (
      <RichText
        paragraphs={section.body}
        className="my-4 leading-[1.65] [&_a]:underline"
      />
    );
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
  if (section.type === 'links') {
    return (
      <ul className="my-1.5">
        {section.items.map((link) => (
          <li key={link.href} className="border-b border-border py-2.75">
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

/**
 * One case-study section: its heading over its body. The slice simulator
 * (app/slice-simulator) draws Prismic's case-study slices with it too.
 */
export function SectionBlock({
  section,
  as: Subheading = 'h3',
  ...props
}: ComponentProps<'section'> & {
  section: CaseStudySection;
  as?: 'h2' | 'h3';
}) {
  return (
    <section {...props}>
      <Subheading className="mt-9 mb-2 font-sans text-caption font-semibold tracking-[0.08em] text-text-muted uppercase">
        {section.heading}
      </Subheading>
      <SectionBody section={section} />
    </section>
  );
}

/**
 * One card in a list page's grid (design: .bk): a book or note opens its
 * own case study; a book with only a link opens that link in a new tab.
 */
function Entry({
  entry,
  as: Heading,
}: {
  entry: CaseStudyEntry;
  as: 'h2' | 'h3';
}) {
  const cover = 'before:absolute before:inset-0 before:rounded-card';
  return (
    <li data-study-card className={styles.book}>
      <Tag size="sm">{entry.tag}</Tag>
      <Heading className="mt-2 mb-1.5 font-sans text-ui leading-body font-semibold">
        {entry.external ? (
          <a
            href={entry.href}
            target="_blank"
            rel="noreferrer"
            className={cover}
          >
            {entry.title}
          </a>
        ) : (
          <CaseStudyLink href={entry.href} className={cover}>
            {entry.title}
          </CaseStudyLink>
        )}
      </Heading>
      {entry.subtitle ? (
        <p className="text-ui text-text-muted">{entry.subtitle}</p>
      ) : null}
      {entry.summary ? <p className="mt-1.5 text-ui">{entry.summary}</p> : null}
      {entry.points?.length ? (
        <ul className="mt-1.5 list-disc pl-5 text-ui">
          {entry.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}
      <p aria-hidden="true" className="mt-3.5 text-sm text-text-muted">
        {entry.external ? 'Open link' : 'Open page'}{' '}
        <span className="font-symbol">↗</span>
      </p>
    </li>
  );
}

/**
 * Screenshot grid, the first spanning both columns (design: .cxr). A
 * project's scenes show in its place, all but the first, which already
 * leads the case study.
 */
function Gallery({
  images,
  scenes,
}: {
  images: CaseStudyContent['gallery'];
  scenes?: CaseStudyContent['scenes'];
}) {
  if (scenes) {
    return (
      <div className="grid grid-cols-2 gap-3.5">
        {Array.from({ length: sceneCount(scenes) - 1 }, (_, i) => (
          <ProjectShot
            key={i}
            art={<ProjectScene set={scenes} index={i + 1} />}
            fit
          />
        ))}
      </div>
    );
  }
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

  const narrow = !study.media && !study.entries;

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
        <SectionBlock
          key={section.heading}
          section={section}
          as={Subheading}
          {...rise(i + 3)}
        />
      ))}

      {study.body?.map((text) => (
        <p key={text} className="my-4 leading-[1.65]" {...rise(3)}>
          {text}
        </p>
      ))}

      {study.entries ? (
        <ul
          className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-3.5"
          {...rise(3)}
        >
          {study.entries.map((entry) => (
            <Entry key={entry.href} entry={entry} as={Subheading} />
          ))}
        </ul>
      ) : null}

      {study.gallery.length || study.scenes ? (
        <div className="mt-7" {...rise(5)}>
          <Gallery images={study.gallery} scenes={study.scenes} />
        </div>
      ) : null}
    </div>
  );
}
