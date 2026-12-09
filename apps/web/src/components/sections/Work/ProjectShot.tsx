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

/** Screenshot panel in a project row (design: .pn). */
export function ProjectShot({ image, wide = false }: ProjectShotProps) {
  return (
    <div
      className={cn(
        'aspect-video rounded-2xl bg-[rgb(127_127_127/14%)] p-3',
        wide && 'col-span-2 aspect-[16/6.6] max-layout:aspect-video',
        styles.shot
      )}
      data-study-media
      data-particles-avoid
      data-particles-perch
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
        <div className="grid size-full place-items-center rounded-media border border-dashed border-border text-sm text-text-muted">
          Add screenshot
        </div>
      )}
    </div>
  );
}
