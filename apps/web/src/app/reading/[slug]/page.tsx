import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudyPage } from '@/components/case-study/CaseStudyPage';
import { getCaseStudy } from '@/data/case-studies';
import { getPortfolioContent } from '@/data/portfolio';
import { READING_HREF, bookHref } from '@/lib/routes';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { reading } = await getPortfolioContent();
  return reading.filter((book) => book.hasNotes).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await getCaseStudy(bookHref((await params).slug));
  return study ? { title: study.title, description: study.intro } : {};
}

/** Notes on one book. */
export default async function BookRoute({ params }: Props) {
  const study = await getCaseStudy(bookHref((await params).slug));
  if (!study) notFound();
  return (
    <CaseStudyPage
      study={study}
      back={{ href: READING_HREF, label: 'All reads' }}
    />
  );
}
