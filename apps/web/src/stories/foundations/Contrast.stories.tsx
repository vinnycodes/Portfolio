import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import {
  ContrastSpecimen,
  type ContrastPair,
} from '@/components/foundations/ContrastSpecimen';

const pairs = [
  {
    label: 'Approved light muted text',
    foreground: '#514d5a',
    background: '#d3c9f3',
    note: 'Current muted token over the approximate light ambient gradient.',
  },
  {
    label: 'Previous light muted text',
    foreground: '#6a6773',
    background: '#d3c9f3',
    note: 'Retained as a documented failing reference, not rendered as text.',
  },
  {
    label: 'Approved dark muted text',
    foreground: '#b6b2c0',
    background: '#282051',
    note: 'Current muted token over the approximate dark ambient gradient.',
  },
  {
    label: 'Previous dark muted text',
    foreground: '#8e8b9a',
    background: '#282051',
    note: 'The previous value narrowly missed the normal-text requirement.',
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
