import type { ReactNode } from 'react';

import { CaseStudy } from '@/components/case-study/CaseStudy';
import { CaseStudyProvider } from '@/components/case-study/CaseStudyProvider';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { getCaseStudies } from '@/data/case-studies';
import { getPortfolioContent } from '@/data/portfolio';

/**
 * The portfolio page's frame: header, footer, and the overlay its cards
 * open. Case studies render on the server and are handed to
 * {@link CaseStudyProvider}, which shows one when its card is clicked.
 */
export default async function SiteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [content, studies] = await Promise.all([
    getPortfolioContent(),
    getCaseStudies(),
  ]);

  return (
    <CaseStudyProvider
      entries={studies.map((study) => ({
        href: study.href,
        title: study.title,
        transition: study.transition,
        closeLabel: study.closeLabel,
        content: <CaseStudy study={study} />,
      }))}
    >
      <div className="min-h-svh">
        <Header site={content.site} />
        <main>{children}</main>
        <Footer site={content.site} faq={content.faq} />
      </div>
    </CaseStudyProvider>
  );
}
