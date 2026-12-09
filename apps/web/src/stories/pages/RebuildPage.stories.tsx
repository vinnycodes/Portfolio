import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { About } from '@/components/sections/About';
import { Hero } from '@/components/sections/Hero';
import { Play } from '@/components/sections/Play';
import { Work } from '@/components/sections/Work';
import { mockPortfolioContent } from '@/data/mock/portfolio';
import { mockVisitors } from '@/data/mock/visitors';

function RebuildComposition() {
  return (
    <div className="min-h-svh">
      <Header site={mockPortfolioContent.site} />
      <main>
        <Hero
          profile={mockPortfolioContent.profile}
          site={mockPortfolioContent.site}
          visitors={mockVisitors()}
        />
        <Work
          copy={mockPortfolioContent.work}
          projects={mockPortfolioContent.projects}
        />
        <Play
          copy={mockPortfolioContent.play}
          sideProjects={mockPortfolioContent.sideProjects}
          featuredSideProject={mockPortfolioContent.featuredSideProject}
          inspiration={mockPortfolioContent.inspiration}
          reading={mockPortfolioContent.reading}
        />
        <About
          copy={mockPortfolioContent.about}
          profile={mockPortfolioContent.profile}
          experience={mockPortfolioContent.experience}
          awards={mockPortfolioContent.awards}
        />
      </main>
      <Footer site={mockPortfolioContent.site} faq={mockPortfolioContent.faq} />
    </div>
  );
}

const meta = {
  title: 'Pages/Rebuild',
  component: RebuildComposition,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof RebuildComposition>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Narrow: Story = {
  globals: {
    viewport: { value: 'mobile', isRotated: false },
  },
};
