import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { SiteHeader } from '@/components/SiteHeader';

const meta = {
  title: 'Legacy/SiteHeader',
  component: SiteHeader,
  tags: ['autodocs'],
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
