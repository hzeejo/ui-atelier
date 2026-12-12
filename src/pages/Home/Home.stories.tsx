import preview from '../../../.storybook/preview';
import { Home } from './Home';

const meta = preview.meta({
  component: Home,
  parameters: { layout: 'fullscreen' },
});

export const Default = meta.story({});
