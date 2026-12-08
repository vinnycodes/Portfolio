import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Button, ButtonLink } from '@/components/ui/Button';
import { MailIcon, MoonIcon } from '@/components/ui/Icon';

const meta = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Call to action (design: .cta). */
export const Solid: Story = {
  args: { variant: 'solid', children: 'Let’s work together' },
};

/** Round icon button (design: #thm). */
export const Outline: Story = {
  args: {
    variant: 'outline',
    'aria-label': 'Toggle theme',
    children: <MoonIcon size={18} />,
  },
};

/** Square icon button, tinted on hover (design: .drop a). */
export const Ghost: Story = {
  args: {
    variant: 'ghost',
    'aria-label': 'Email',
    children: <MailIcon />,
  },
};

/** Outlined text pill (design: .cs2). */
export const Pill: Story = {
  args: {
    variant: 'pill',
    children: (
      <>
        View case study <span aria-hidden="true">↗</span>
      </>
    ),
  },
};

/** Any style as a link. */
export const AsLink: Story = {
  render: () => (
    <ButtonLink variant="pill" href="#work">
      View work
    </ButtonLink>
  ),
};
