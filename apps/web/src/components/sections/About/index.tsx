import Image from 'next/image';

import { Section } from '@/components/layout/Section';
import { cn } from '@/lib/cn';
import type {
  ProfileContent,
  SectionCopy,
  TimelineEntry,
} from '@/types/content';

import styles from './About.module.scss';
import { Timeline } from './Timeline';

interface AboutProps {
  copy: SectionCopy;
  profile: ProfileContent;
  experience: readonly TimelineEntry[];
  awards: readonly TimelineEntry[];
}

const groupHeading = 'prtfo-subheading mt-12 mb-2';

/**
 * Story (design: #about): a sticky portrait beside the story, then
 * experience (scrolls past five roles) and awards.
 */
export function About({ copy, profile, experience, awards }: AboutProps) {
  return (
    <Section.Root id="about" aria-labelledby="about-title">
      <Section.Title id="about-title" className="mb-9">
        {copy.title}
      </Section.Title>
      <div className="grid grid-cols-[0.8fr_1.2fr] items-start gap-18 max-layout:grid-cols-1 max-layout:gap-10">
        {profile.portrait ? (
          <div className="layout:sticky layout:top-24">
            <div
              className={cn(
                'overflow-hidden rounded-[1.375rem] border border-border px-4.5 pt-4.5',
                styles.frame
              )}
            >
              <Image
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                width={profile.portrait.width}
                height={profile.portrait.height}
                sizes="(min-width: 51.25rem) 40vw, 100vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        ) : null}
        <div>
          {copy.intro ? (
            <p className="prtfo-statement mb-5 max-w-[30ch]">{copy.intro}</p>
          ) : null}
          {profile.story.map((paragraph) => (
            <p key={paragraph} className="mb-4 max-w-[56ch]">
              {paragraph}
            </p>
          ))}

          <h3 className={groupHeading}>Experience</h3>
          <div
            tabIndex={0}
            role="region"
            aria-label="Experience, most recent first. Scroll for earlier roles."
            className={cn(
              'max-h-52 overflow-y-auto rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-muted [&_li:last-child]:border-b-0',
              styles.scroller
            )}
          >
            <Timeline entries={experience} />
          </div>
          <p className="mt-2 text-caption text-text-muted">
            Most recent first. Scroll for earlier roles.
          </p>

          {awards.length > 0 ? (
            <>
              <h3 className={groupHeading}>Awards</h3>
              <Timeline entries={awards} />
            </>
          ) : null}
        </div>
      </div>
    </Section.Root>
  );
}
