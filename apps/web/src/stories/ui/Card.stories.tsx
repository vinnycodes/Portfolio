import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Card } from '@/components/ui/Card';

const meta = {
  title: 'UI/Card',
  component: Card.Root,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="grid max-w-5xl gap-3.5 p-6 layout:grid-cols-2">
        <Story />
      </div>
    ),
  ],
  args: {
    children: (
      <>
        <Card.Badge>In progress</Card.Badge>
        <Card.Title>Mock side project</Card.Title>
        <Card.Description>
          Placeholder summary describing what the project does and why it
          exists.
        </Card.Description>
        <Card.Tags aria-label="Technologies">
          <Card.Tag>TypeScript</Card.Tag>
          <Card.Tag>WebRTC</Card.Tag>
        </Card.Tags>
      </>
    ),
  },
} satisfies Meta<typeof Card.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Wide: Story = { args: { span: 'wide' } };

/** Hover lift and the "Open" pill (visual only until Phase 4). */
export const Interactive: Story = {
  args: {
    interactive: true,
    children: (
      <>
        <Card.Badge>In progress</Card.Badge>
        <Card.Title>Interactive card</Card.Title>
        <Card.Description>Hover to see the lift and shadow.</Card.Description>
        <Card.Tags aria-label="Technologies">
          <Card.Tag>TypeScript</Card.Tag>
        </Card.Tags>
        <Card.Open />
      </>
    ),
  },
};

export const WithMedia: Story = {
  args: {
    children: (
      <>
        <Card.Badge>Ongoing</Card.Badge>
        <Card.Media aria-hidden="true">
          <div className="aspect-[2/1] bg-action-muted" />
        </Card.Media>
        <Card.Title>Card with media</Card.Title>
        <Card.Description>Media sits under the status.</Card.Description>
      </>
    ),
  },
};

export const Minimal: Story = {
  args: {
    children: (
      <Card.Title>Title only — every other part is optional</Card.Title>
    ),
  },
};

export const LongContent: Story = {
  args: {
    children: (
      <>
        <Card.Badge>Archived</Card.Badge>
        <Card.Title>
          A much longer project title that needs to wrap onto several lines
        </Card.Title>
        <Card.Description>
          A long description that keeps going to check the measure and spacing
          hold up when reviewed content runs longer than the reference copy did.
        </Card.Description>
        <Card.Tags aria-label="Technologies">
          {['TypeScript', 'Next.js', 'WebRTC', 'Embeddings', 'Retrieval'].map(
            (tag) => (
              <Card.Tag key={tag}>{tag}</Card.Tag>
            )
          )}
        </Card.Tags>
      </>
    ),
  },
};
