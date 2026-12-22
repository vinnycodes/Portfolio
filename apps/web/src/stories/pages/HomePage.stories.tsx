import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { About } from '@/components/sections/About';
import { Hero } from '@/components/sections/Hero';
import { Play } from '@/components/sections/Play';
import { Work } from '@/components/sections/Work';
import { portfolioFixture } from '@/stories/fixtures';
import { mockVisitors } from '@/data/mock/visitors';

function HomeComposition() {
  return (
    <div className="min-h-svh">
      <Header site={portfolioFixture.site} />
      <main>
        <Hero
          profile={portfolioFixture.profile}
          site={portfolioFixture.site}
          visitors={mockVisitors()}
        />
        <Work
          copy={portfolioFixture.work}
          projects={portfolioFixture.projects}
        />
        <Play
          copy={portfolioFixture.play}
          sideProjects={portfolioFixture.sideProjects}
          featuredSideProject={portfolioFixture.featuredSideProject}
          inspiration={portfolioFixture.inspiration}
          reading={portfolioFixture.reading}
          notes={portfolioFixture.notes}
          collections={portfolioFixture.collections}
        />
        <About
          copy={portfolioFixture.about}
          profile={portfolioFixture.profile}
          experience={portfolioFixture.experience}
          awards={portfolioFixture.awards}
        />
      </main>
      <Footer site={portfolioFixture.site} faq={portfolioFixture.faq} />
    </div>
  );
}

const meta = {
  title: 'Pages/Home',
  component: HomeComposition,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof HomeComposition>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Narrow: Story = {
  globals: {
    viewport: { value: 'mobile', isRotated: false },
  },
};
