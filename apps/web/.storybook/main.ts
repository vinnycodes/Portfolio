import { fileURLToPath } from 'node:url';

import type { StorybookConfig } from '@storybook/nextjs-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)', '../src/**/*.mdx'],
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-themes',
    '@storybook/addon-vitest',
  ],
  framework: { name: '@storybook/nextjs-vite', options: {} },
  core: {
    disableTelemetry: true, // 👈 Disables telemetry
  },
  // Mirrors `sassOptions.loadPaths` in next.config.ts so modules can
  // `@use 'scss' as *;`.
  viteFinal: (viteConfig) => {
    viteConfig.css ??= {};
    viteConfig.css.preprocessorOptions = {
      ...viteConfig.css.preprocessorOptions,
      scss: {
        ...viteConfig.css.preprocessorOptions?.scss,
        loadPaths: [fileURLToPath(new URL('../src/styles', import.meta.url))],
      },
    };
    return viteConfig;
  },
};

export default config;
