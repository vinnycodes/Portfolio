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
import { Play } from '@/components/sections/Play';
import { Work } from '@/components/sections/Work';
import { getSimulatedContent } from '@/data/portfolio';
import { toSections } from '@/data/prismic';

export const metadata: Metadata = { title: 'Slice simulator' };

type CaseStudySlice = Content.ProjectDocument['data']['slices'][number];

const HOME_SLICES = new Set(['hero', 'work', 'play', 'about', 'faq']);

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
  const home = slices.filter((slice) =>
    HOME_SLICES.has(slice.slice_type)
  ) as Content.HomepageDocument['data']['slices'];
  const content = await getSimulatedContent(home);

  return (
    <SliceSimulator background="var(--color-canvas)">
      {slices.map((slice) => {
        switch (slice.slice_type) {
          case 'hero':
            return (
              <Hero
                key={slice.id}
                profile={content.profile}
                site={content.site}
                visitors={[]}
              />
            );
          case 'work':
            return (
              <Work
                key={slice.id}
                copy={content.work}
                projects={content.projects}
              />
            );
          case 'play':
            return (
              <Play
                key={slice.id}
                copy={content.play}
                sideProjects={content.sideProjects}
                featuredSideProject={content.featuredSideProject}
                inspiration={content.inspiration}
                reading={content.reading}
                notes={content.notes}
                collections={content.collections}
              />
            );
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
