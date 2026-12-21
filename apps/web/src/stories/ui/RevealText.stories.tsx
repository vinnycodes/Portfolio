import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, within } from 'storybook/test';

import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { WordSwap } from '@/components/ui/WordSwap';

/** Marks the page as the inline init script would, so reveals play. */
function withReveal(Story: () => React.ReactNode) {
  document.documentElement.setAttribute('data-reveal-ready', '');
  return <Story />;
}

const meta = {
  title: 'UI/RevealText',
  component: RevealText,
  args: {
    as: 'h2',
    className: 'prtfo-h1',
    base: 1,
    step: 1.2,
    children: 'Ask about Vinny',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof RevealText>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Static fallback: without the init flag (reduced motion, no JavaScript)
 * the text simply shows. It's in the page once, not split up or repeated.
 */
export const Static: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Ask about Vinny' })
    ).toHaveTextContent(/^Ask about Vinny$/);
  },
};

/** Words rise from their masks in turn. */
export const Revealed: Story = {
  decorators: [withReveal],
  render: (args) => (
    <Reveal trigger="load">
      <RevealText {...args} />
      <p data-reveal-block="5" className="prtfo-description mt-3">
        A block that fades up after the words.
      </p>
    </Reveal>
  ),
};

/** An inline control stays accessible and reveals as one word. */
export const WithInlineControl: Story = {
  decorators: [withReveal],
  render: (args) => (
    <Reveal trigger="load">
      <RevealText {...args} as="h1">
        I’m Vinny Nyamu, a <WordSwap words={['software engineer', 'builder']} />{' '}
        lost in the art of building.
      </RevealText>
    </Reveal>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('button', { name: 'software engineer' })
    ).toBeVisible();
  },
};

export const LongText: Story = {
  decorators: [withReveal],
  args: {
    children:
      'A deliberately long heading that wraps over several lines to check the masks keep each line intact',
  },
  render: (args) => (
    <Reveal trigger="load">
      <RevealText {...args} />
    </Reveal>
  ),
};
