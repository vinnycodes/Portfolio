import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { PortfolioShell } from '@/components/PortfolioShell';

const meta = {
  title: 'Legacy/PortfolioShell',
  component: PortfolioShell,
} satisfies Meta<typeof PortfolioShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
