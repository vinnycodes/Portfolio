import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudyPage } from '@/components/case-study/CaseStudyPage';
import { getCaseStudy } from '@/data/case-studies';
import { getPortfolioContent } from '@/data/portfolio';
import { NOTES_HREF, noteHref } from '@/lib/routes';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { notes } = await getPortfolioContent();
  return notes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await getCaseStudy(noteHref((await params).slug));
  return study ? { title: study.title, description: study.intro } : {};
}

/** One note. */
export default async function NoteRoute({ params }: Props) {
  const study = await getCaseStudy(noteHref((await params).slug));
  if (!study) notFound();
  return (
    <CaseStudyPage
      study={study}
      back={{ href: NOTES_HREF, label: 'All notes' }}
    />
  );
}
