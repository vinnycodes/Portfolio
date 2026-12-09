import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudyPage } from '@/components/case-study/CaseStudyPage';
import { getCaseStudy } from '@/data/case-studies';
import { getPortfolioContent } from '@/data/portfolio';
import { workHref } from '@/lib/routes';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { projects, sideProjects } = await getPortfolioContent();
  return [
    ...projects.filter((p) => p.presentation === 'case-study'),
    ...sideProjects,
  ].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await getCaseStudy(workHref((await params).slug));
  return study
    ? { title: `${study.title} · Vinny Nyamu`, description: study.intro }
    : {};
}

/** A project's or side project's case study. */
export default async function WorkRoute({ params }: Props) {
  const study = await getCaseStudy(workHref((await params).slug));
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
