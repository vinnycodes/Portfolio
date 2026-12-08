import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Card } from '@/components/ui/Card';

const meta = {
  title: 'UI/Card',
  component: Card.Root,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="grid max-w-5xl gap-5 p-6 layout:grid-cols-2">
        <Story />
      </div>
    ),
  ],
  args: {
    children: (
      <>
        <Card.Header>
          <Card.Badge>In progress</Card.Badge>
          <Card.Title>Mock side project</Card.Title>
        </Card.Header>
        <Card.Description>
          Placeholder summary describing what the project does and why it
          exists.
        </Card.Description>
        <Card.Tags aria-label="Technologies">
          <Card.Tag>TypeScript</Card.Tag>
          <Card.Tag>Next.js</Card.Tag>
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

export const WithMedia: Story = {
  args: {
    children: (
      <>
        <Card.Media aria-hidden="true">
          <div className="aspect-video bg-action-muted" />
        </Card.Media>
        <Card.Header>
          <Card.Title>Card with media</Card.Title>
        </Card.Header>
        <Card.Description>Media sits above the header.</Card.Description>
        <Card.Footer>
          <a href="#card">Read the case study</a>
        </Card.Footer>
      </>
    ),
  },
};

export const Minimal: Story = {
  args: {
    children: (
      <Card.Header>
        <Card.Title>Title only — every other part is optional</Card.Title>
      </Card.Header>
    ),
  },
};

export const LongContent: Story = {
  args: {
    children: (
      <>
        <Card.Header>
          <Card.Badge>Archived</Card.Badge>
          <Card.Title>
            A much longer project title that needs to wrap onto several lines
          </Card.Title>
        </Card.Header>
        <Card.Description>
          A long description checks the measure and rhythm when content is
          verbose. It should wrap naturally without breaking the layout or
          pushing the footer out of alignment with neighbouring cards.
        </Card.Description>
        <Card.Tags aria-label="Technologies">
          {[
            'TypeScript',
            'React',
            'Next.js',
            'PostgreSQL',
            'Redis',
            'Docker',
            'Playwright',
          ].map((tag) => (
            <Card.Tag key={tag}>{tag}</Card.Tag>
          ))}
        </Card.Tags>
      </>
    ),
  },
};
