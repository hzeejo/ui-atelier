import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/styles/global.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: {
      options: {
        mobile: { name: '모바일 390', styles: { width: '390px', height: '844px' } },
        tablet: { name: '태블릿 768', styles: { width: '768px', height: '1024px' } },
        desktop: { name: 'PC 1440', styles: { width: '1440px', height: '900px' } },
      },
    },
  },
});
