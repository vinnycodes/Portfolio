import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Vinny Nyamu · Portfolio System',
    brandUrl: '?path=/docs/welcome--docs',
    colorPrimary: '#7c5cff',
    colorSecondary: '#ff5fa2',
    appBg: '#f5f3ef',
    appContentBg: '#ffffff',
    appBorderColor: '#dcd8d0',
    appBorderRadius: 12,
    fontBase: '"Inter Tight", ui-sans-serif, system-ui, sans-serif',
    fontCode: 'ui-monospace, SFMono-Regular, Consolas, monospace',
    textColor: '#15141b',
    textMutedColor: '#6a6773',
    barTextColor: '#6a6773',
    barSelectedColor: '#7c5cff',
    barHoverColor: '#15141b',
    inputBg: '#ffffff',
    inputBorder: '#dcd8d0',
    inputTextColor: '#15141b',
    inputBorderRadius: 8,
  }),
});
