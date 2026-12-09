import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, userEvent, within } from 'storybook/test';

import { AskChat } from '@/components/ask/AskChat';
import { AskProvider } from '@/components/ask/AskProvider';
import { Footer } from '@/components/layout/Footer';
import { mockPortfolioContent } from '@/data/mock/portfolio';

const { faq, site } = mockPortfolioContent;

/** A tall page ending in the FAQ, with the chat button over it. */
function Demo() {
  return (
    <AskProvider content={faq}>
      <div className="h-[150vh]" />
      <Footer site={site} faq={faq} />
      <AskChat content={faq} />
    </AskProvider>
  );
}

/**
 * The floating chat button. Scroll down and it flies into the FAQ; scroll
 * back up and it returns. Both hold the same conversation. With reduced
 * motion they simply swap.
 */
const meta = {
  title: 'Interactions/Ask',
  component: Demo,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The button drops in. */
export const Default: Story = {};

/** A question asked in the chat window; Escape closes it. */
export const Asked: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole('button', { name: faq.title });
    await userEvent.click(button);
    const chat = await canvas.findByRole('dialog', { name: faq.title });
    const { question, answer } = faq.entries[0];
    await userEvent.click(within(chat).getByRole('button', { name: question }));
    await expect(await within(chat).findByText(answer)).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await expect(chat).not.toBeInTheDocument();
    await expect(button).toHaveFocus();
  },
};

/** The chat window, open. */
export const Open: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      await within(canvasElement).findByRole('button', { name: faq.title })
    );
  },
};
