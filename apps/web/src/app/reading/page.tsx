import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudyPage } from '@/components/case-study/CaseStudyPage';
import { getCaseStudy } from '@/data/case-studies';
import { READING_HREF } from '@/lib/routes';

export async function generateMetadata(): Promise<Metadata> {
  const study = await getCaseStudy(READING_HREF);
  return study ? { title: study.title, description: study.intro } : {};
}

/** Reading notes. */
export default async function ReadingRoute() {
  const study = await getCaseStudy(READING_HREF);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
