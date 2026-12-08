import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview } from '@storybook/nextjs-vite';

import { fontVariables } from '../src/styles/fonts';
import '../src/styles/tailwind.css';
import '../src/styles/global.scss';
import '../src/styles/storybook-docs.scss';

const preview: Preview = {
  parameters: {
    a11y: { test: 'error' },
    layout: 'fullscreen',
    options: {
      storySort: {
        order: [
          'Welcome',
          'Rebuild',
          'Foundations',
          'Actions',
          'Layout',
          'UI',
          'Navigation',
          'Content',
          'Motion',
          'Sections',
          'Pages',
          'Patterns',
          'Playground',
          'Legacy',
        ],
      },
    },
    viewport: {
      options: {
        mobile: {
          name: 'Mobile · 375',
          styles: { width: '375px', height: '812px' },
        },
        compactBelow: {
          name: 'Before compact · 519',
          styles: { width: '519px', height: '900px' },
        },
        compact: {
          name: 'Compact boundary · 520',
          styles: { width: '520px', height: '900px' },
        },
        layoutBelow: {
          name: 'Before layout · 819',
          styles: { width: '819px', height: '1024px' },
        },
        layout: {
          name: 'Layout boundary · 820',
          styles: { width: '820px', height: '1024px' },
        },
        content: {
          name: 'Content width · 1120',
          styles: { width: '1120px', height: '1000px' },
        },
        wide: {
          name: 'Wide review · 1440',
          styles: { width: '1440px', height: '1000px' },
        },
      },
    },
  },
  decorators: [
    (Story) => {
      document.documentElement.classList.add(...fontVariables.split(' '));
      return Story();
    },
    withThemeByDataAttribute({
      themes: { dark: 'dark', light: 'light' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  tags: ['autodocs', 'test'],
};

export default preview;
