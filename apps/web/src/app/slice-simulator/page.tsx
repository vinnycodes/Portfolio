import type { Content } from '@prismicio/client';
import {
  SliceSimulator,
  type SliceSimulatorParams,
  getSlices,
} from '@prismicio/next';
import type { Metadata } from 'next';

import { SectionBlock } from '@/components/case-study/CaseStudy';
import { Faq } from '@/components/layout/Footer/Faq';
import { About } from '@/components/sections/About';
import { Hero } from '@/components/sections/Hero';
import { Work } from '@/components/sections/Work';
import { getSimulatedContent } from '@/data/portfolio';
import { toSections } from '@/data/prismic';

export const metadata: Metadata = { title: 'Slice simulator' };

type CaseStudySlice = Content.ProjectDocument['data']['slices'][number];

/** The FlightStory page's slices; the rest are case-study slices. */
const PAGE_SLICES = new Set([
  'fs_hero',
  'fs_why',
  'fs_brief',
  'fs_work',
  'fs_role',
  'fs_culture',
  'fs_concept',
  'about',
  'faq',
]);

/**
 * Live slice previews for Prismic's Page Builder. Prismic loads this page
 * in a frame and sends the slices being edited; each is drawn with the
 * site's own component, so the preview matches the real page.
 *
 * @see {@link https://prismic.io/docs/nextjs#live-previews-in-the-page-builder}
 */
export default async function SliceSimulatorPage({
  searchParams,
}: SliceSimulatorParams) {
  const slices = getSlices((await searchParams).state);
  const page = slices.filter((slice) =>
    PAGE_SLICES.has(slice.slice_type)
  ) as Content.FlightstoryDocument['data']['slices'];
  const content = await getSimulatedContent(page);

  return (
    <SliceSimulator background="var(--color-canvas)">
      {slices.map((slice) => {
        switch (slice.slice_type) {
          case 'fs_hero':
            return (
              <Hero
                key={slice.id}
                profile={content.profile}
                site={content.site}
                visitors={[]}
              />
            );
          case 'fs_work':
            return (
              <Work
                key={slice.id}
                copy={content.work}
                projects={content.projects}
              />
            );
          // Drawn once their FlightStory components exist.
          case 'fs_why':
          case 'fs_brief':
          case 'fs_role':
          case 'fs_culture':
          case 'fs_concept':
            return null;
          case 'about':
            return (
              <About
                key={slice.id}
                copy={content.about}
                profile={content.profile}
                experience={content.experience}
                awards={content.awards}
              />
            );
          case 'faq':
            return <Faq key={slice.id} content={content.faq} />;
          default: {
            const [section] = toSections([slice as CaseStudySlice]);
            return section ? (
              <div key={slice.id} className="mx-auto max-w-205 px-6">
                <SectionBlock section={section} />
              </div>
            ) : null;
          }
        }
      })}
    </SliceSimulator>
  );
}
