import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudyPage } from '@/components/case-study/CaseStudyPage';
import { getCaseStudy } from '@/data/case-studies';
import { getPortfolioContent } from '@/data/portfolio';
import { HERO_CARD } from '@/lib/og';
import { workHref } from '@/lib/routes';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { projects, sideProjects, flightStory } = await getPortfolioContent();
  return [
    ...projects.filter((p) => p.presentation === 'case-study'),
    ...sideProjects,
    ...flightStory.highlights,
  ].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await getCaseStudy(workHref((await params).slug));
  if (!study) return {};
  // Its own card text, with the hero's image (as every page but StevensNotes).
  const card = { title: study.title, description: study.intro };
  return {
    ...card,
    openGraph: {
      ...card,
      images: [HERO_CARD],
      type: 'article',
      siteName: 'Vinny Builds',
      url: study.href,
    },
    twitter: { ...card, card: 'summary_large_image', images: [HERO_CARD] },
  };
}

/** A project's, side project's or FlightStory highlight's case study. */
export default async function WorkRoute({ params }: Props) {
  const study = await getCaseStudy(workHref((await params).slug));
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
