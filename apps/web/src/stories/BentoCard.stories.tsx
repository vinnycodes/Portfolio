import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { BentoCard } from '@/components/BentoCard';

const meta = {
  title: 'Surfaces/BentoCard',
  component: BentoCard,
  args: {
    eyebrow: 'Principle',
    title: 'Clarity over ceremony',
    description: 'The smallest robust solution wins.',
  },
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof BentoCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Blue: Story = { args: { tone: 'blue' } };
