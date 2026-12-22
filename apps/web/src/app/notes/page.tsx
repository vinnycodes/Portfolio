import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudyPage } from '@/components/case-study/CaseStudyPage';
import { getCaseStudy } from '@/data/case-studies';
import { NOTES_HREF } from '@/lib/routes';

export async function generateMetadata(): Promise<Metadata> {
  const study = await getCaseStudy(NOTES_HREF);
  return study ? { title: study.title, description: study.intro } : {};
}

/** Current notes: every note, as cards. */
export default async function NotesRoute() {
  const study = await getCaseStudy(NOTES_HREF);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
