import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Section } from '@/components/layout/Section';

const meta = {
  title: 'Layout/Section',
  component: Section.Root,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    'aria-labelledby': 'section-story-title',
    children: (
      <Section.Header>
        <Section.Eyebrow>Selected work</Section.Eyebrow>
        <Section.Title id="section-story-title">
          Case studies that explain the decisions.
        </Section.Title>
        <Section.Lead>
          Section.Root provides page rhythm and the shared Container. Compose
          parts inside it.
        </Section.Lead>
      </Section.Header>
    ),
  },
} satisfies Meta<typeof Section.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Secondary: Story = { args: { tone: 'secondary' } };

export const Display: Story = {
  args: {
    children: (
      <Section.Header>
        <Section.Eyebrow>Display size</Section.Eyebrow>
        <Section.Title id="section-story-title" size="display">
          Let’s build something great.
        </Section.Title>
      </Section.Header>
    ),
  },
};

export const TitleOnly: Story = {
  args: {
    children: (
      <Section.Title id="section-story-title">
        A deliberately long section heading that wraps across several lines to
        check balance and measure.
      </Section.Title>
    ),
  },
};
