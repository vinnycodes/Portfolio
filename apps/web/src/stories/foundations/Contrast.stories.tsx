import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import {
  ContrastSpecimen,
  type ContrastPair,
} from '@/components/foundations/ContrastSpecimen';

const pairs = [
  {
    label: 'Light muted text',
    foreground: '#6a6773',
    background: '#f5f3ef',
    note: 'Current muted token on the page.',
  },
  {
    label: 'Dark muted text',
    foreground: '#8e8b9a',
    background: '#08080d',
    note: 'Current muted token on the page.',
  },
  {
    label: 'Light muted text on a card',
    foreground: '#6a6773',
    background: '#ffffff',
    note: 'Cards are lighter than the page.',
  },
  {
    label: 'Dark muted text on a card',
    foreground: '#8e8b9a',
    background: '#101018',
    note: 'Cards are lighter than the page.',
  },
] as const satisfies readonly ContrastPair[];

const meta = {
  title: 'Foundations/Contrast',
  component: ContrastSpecimen,
  args: { pairs },
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof ContrastSpecimen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MutedText: Story = {};
