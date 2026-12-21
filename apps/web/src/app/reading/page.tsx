import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudyPage } from '@/components/case-study/CaseStudyPage';
import { getCaseStudy } from '@/data/case-studies';
import { READING_HREF } from '@/lib/routes';

export const metadata: Metadata = { title: 'Current reads · Vinny Nyamu' };

/** Reading notes. */
export default async function ReadingRoute() {
  const study = await getCaseStudy(READING_HREF);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
