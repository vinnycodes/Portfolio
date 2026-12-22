import type { ReactNode } from 'react';

import { AskChat } from '@/components/ask/AskChat';
import { AskProvider } from '@/components/ask/AskProvider';
import { CaseStudy } from '@/components/case-study/CaseStudy';
import { CaseStudyProvider } from '@/components/case-study/CaseStudyProvider';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { StevensNotesPage } from '@/components/sections/Brief/StevensNotesPage';
import { getCaseStudies } from '@/data/case-studies';
import { getPortfolioContent } from '@/data/portfolio';
import { STEVENS_NOTES_HREF } from '@/lib/routes';

/**
 * The portfolio page's frame: skip link, header, footer, the chat button, and the
 * overlay its cards open. Case studies render on the server and are handed to
 * {@link CaseStudyProvider}, which shows one when its card is clicked. The
 * Ship step's StevensNotes opens through it too.
 */
export default async function SiteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [content, studies] = await Promise.all([
    getPortfolioContent(),
    getCaseStudies(),
  ]);

  return (
    <AskProvider content={content.faq}>
      <CaseStudyProvider
        floating={<AskChat content={content.faq} />}
        entries={studies
          .map((study) => ({
            href: study.href,
            title: study.title,
            transition: study.transition,
            closeLabel: study.closeLabel,
            content: <CaseStudy study={study} />,
          }))
          // The Ship step's expand button opens the live demo the same way.
          .concat({
            href: STEVENS_NOTES_HREF,
            title: 'StevensNotes',
            transition: 'curtain',
            closeLabel: 'Back to the brief',
            content: (
              <StevensNotesPage footnote={content.flightStory.brief.footnote} />
            ),
          })}
      >
        <div className="min-h-svh">
          {/* Off screen until it's focused with Tab. */}
          <a
            href="#main"
            className="fixed top-2 left-2 z-30 -translate-y-20 rounded-lg bg-text p-3 text-canvas focus:translate-y-0"
          >
            Skip to content
          </a>
          <Header site={content.site} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer site={content.site} faq={content.faq} />
        </div>
      </CaseStudyProvider>
    </AskProvider>
  );
}
