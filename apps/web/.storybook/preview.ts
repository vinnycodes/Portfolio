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
          'Navigation',
          'Content',
          'Motion',
          'Sections',
          'Pages',
          'Patterns',
          'Playground',
        ],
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
