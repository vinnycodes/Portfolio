import Image from 'next/image';
import type { ReactNode } from 'react';

import { CaseStudyLink } from '@/components/case-study/CaseStudyLink';
import { cn } from '@/lib/cn';
import type { ProjectImage } from '@/types/content';

import styles from './Work.module.scss';

/** Which part of a screenshot survives cropping. */
export const focal = {
  top: 'object-top',
  center: 'object-center',
  bottom: 'object-bottom',
} as const;

interface ProjectShotProps {
  /** Missing images render the design's dashed placeholder. */
  image?: ProjectImage;
  /** Drawn in place of a screenshot (a project's pixel scene). */
  art?: ReactNode;
  /** Spans both grid columns with a wider ratio (16:9 below layout). */
  wide?: boolean;
  /**
   * Sized to the FlightStory scenes' own shape (160×86 wide, 160×104
   * otherwise) so a case study shows them whole; a row's panels crop.
   */
  fit?: boolean;
  /** Opens this case study from the whole panel, like a highlight card. */
  study?: { href: string; title: string };
}

/** Panel size: span and aspect ratio. */
function panel(wide: boolean, fit: boolean) {
  if (fit) return wide ? 'col-span-2 aspect-[160/86]' : 'aspect-[160/104]';
  return wide
    ? 'col-span-2 aspect-[16/6.6] max-layout:aspect-video'
    : 'aspect-video';
}

/**
 * Screenshot panel (design: .pn). In a project row the screenshot rises out
 * of the panel on hover; in a case study's gallery it only lifts.
 *
 * The screen inside is what flies into the case study, so it leaves from
 * wherever the hover has put it.
 *
 * @see components/sections/Work/Work.module.scss
 */
export function ProjectShot({
  image,
  art,
  wide = false,
  fit = false,
  study,
}: ProjectShotProps) {
  return (
    <div
      className={cn(panel(wide, fit), styles.shot)}
      data-particles-avoid
      data-particles-perch
    >
      <div
        className={cn('text-sm', styles.screen, !image && !art && styles.empty)}
        data-study-media
      >
        {art ? (
          art
        ) : image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 51.25rem) 100vw, 40rem"
            className={cn(
              'size-full rounded-media object-cover shadow-[0_10px_30px_-12px_rgb(0_0_0/40%)]',
              focal[image.focalPoint ?? 'center']
            )}
          />
        ) : (
          'Add screenshot'
        )}
      </div>
      {study ? (
        <CaseStudyLink
          href={study.href}
          aria-label={`Open ${study.title}`}
          className="absolute inset-0 z-4 rounded-[1rem]"
        />
      ) : null}
    </div>
  );
}
