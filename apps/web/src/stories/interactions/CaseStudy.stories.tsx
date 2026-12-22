import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, screen, userEvent, waitFor, within } from 'storybook/test';

import { CaseStudy } from '@/components/case-study/CaseStudy';
import { CaseStudyProvider } from '@/components/case-study/CaseStudyProvider';
import { Play } from '@/components/sections/Play';
import { Work } from '@/components/sections/Work';
import { toCaseStudies } from '@/data/case-studies';
import { portfolioFixture } from '@/stories/fixtures';
import type { CaseStudyTransition } from '@/types/content';

const studies = toCaseStudies(portfolioFixture);

const transitions: CaseStudyTransition[] = [
  'curtain',
  'wipe',
  'columns',
  'slices',
  'typewriter',
  'circle',
  'stack',
  'slide-over',
  'cube',
  'carousel',
  'peel',
  'expand',
];

interface DemoProps {
  /** Use one transition for every card, instead of each card's own. */
  transition?: CaseStudyTransition;
}

/** The site's cards inside the overlay provider. */
function Demo({ transition }: DemoProps) {
  const {
    work,
    projects,
    play,
    sideProjects,
    featuredSideProject,
    inspiration,
    notes,
    reading,
    collections,
  } = portfolioFixture;
  return (
    <CaseStudyProvider
      entries={studies.map((study) => ({
        href: study.href,
        title: study.title,
        transition: transition ?? study.transition,
        closeLabel: study.closeLabel,
        content: <CaseStudy study={study} />,
      }))}
    >
      <Work copy={work} projects={projects} />
      <Play
        copy={play}
        sideProjects={sideProjects}
        featuredSideProject={featuredSideProject}
        inspiration={inspiration}
        reading={reading}
        notes={notes}
        collections={collections}
      />
    </CaseStudyProvider>
  );
}

/**
 * Cards open their case study over the page. Each link also has a page of
 * its own (`/work/[slug]`, `/reading`), which is where it goes without
 * JavaScript, in a new tab, or after a refresh. Pick a `transition` to
 * try it on every card; with reduced motion they all become a short fade.
 */
const meta = {
  title: 'Interactions/Case study',
  component: Demo,
  argTypes: {
    transition: { control: 'select', options: [undefined, ...transitions] },
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Each card's own transition. */
export const Default: Story = {};

/** Opens by keyboard, moves focus in, and Escape hands it back. */
export const OpenAndClose: Story = {
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Open P2P' });
    link.focus();
    await userEvent.keyboard('{Enter}');
    const dialog = await screen.findByRole(
      'dialog',
      { name: 'P2P' },
      { timeout: 4000 }
    );
    await waitFor(
      () =>
        expect(
          within(dialog).getByRole('button', { name: 'Close' })
        ).toHaveFocus(),
      { timeout: 4000 }
    );
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(link).toHaveFocus(), { timeout: 4000 });
  },
};

/** The content alone, as on its own page. */
export const Content: Story = {
  render: () => <CaseStudy study={studies[1]} as="h1" />,
};
