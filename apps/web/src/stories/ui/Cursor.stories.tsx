import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Button } from '@/components/ui/Button';
import { Cursor } from '@/components/ui/Cursor';

const meta = {
  title: 'UI/Cursor',
  component: Cursor,
  parameters: { layout: 'fullscreen' },
  render: () => (
    <>
      {['home', 'work', 'play', 'about', 'contact'].map((id) => (
        <section
          key={id}
          id={id}
          className="grid h-40 place-items-center border-b border-border"
        >
          <Button>{id}</Button>
        </section>
      ))}
      <Cursor />
    </>
  ),
} satisfies Meta<typeof Cursor>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Move the mouse over each section. Needs a mouse, with motion allowed. */
export const Default: Story = {};
