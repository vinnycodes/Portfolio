import Image from 'next/image';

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
  /** Spans both grid columns with a wider ratio (16:9 below layout). */
  wide?: boolean;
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
export function ProjectShot({ image, wide = false }: ProjectShotProps) {
  return (
    <div
      className={cn(
        'aspect-video',
        wide && 'col-span-2 aspect-[16/6.6] max-layout:aspect-video',
        styles.shot
      )}
      data-particles-avoid
      data-particles-perch
    >
      <div
        className={cn('text-sm', styles.screen, !image && styles.empty)}
        data-study-media
      >
        {image ? (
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
    </div>
  );
}
