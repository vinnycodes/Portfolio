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
    label: 'Light muted text on the old homepage',
    foreground: '#514d5a',
    background: '#d3c9f3',
    note: 'Over the approximate light ambient gradient.',
  },
  {
    label: 'Site’s light muted text on that gradient',
    foreground: '#6a6773',
    background: '#d3c9f3',
    note: 'Retained as a documented failing reference, not rendered as text.',
  },
  {
    label: 'Dark muted text on the old homepage',
    foreground: '#b6b2c0',
    background: '#282051',
    note: 'Over the approximate dark ambient gradient.',
  },
  {
    label: 'Site’s dark muted text on that gradient',
    foreground: '#8e8b9a',
    background: '#282051',
    note: 'Narrowly misses the normal-text requirement.',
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

export const MutedTextHistory: Story = {};
