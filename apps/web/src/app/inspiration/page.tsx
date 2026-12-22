import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudyPage } from '@/components/case-study/CaseStudyPage';
import { getCaseStudy } from '@/data/case-studies';
import { INSPIRATION_HREF } from '@/lib/routes';

export async function generateMetadata(): Promise<Metadata> {
  const study = await getCaseStudy(INSPIRATION_HREF);
  return study ? { title: study.title, description: study.intro } : {};
}

/** Current inspiration: groups of links to design and people. */
export default async function InspirationRoute() {
  const study = await getCaseStudy(INSPIRATION_HREF);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
