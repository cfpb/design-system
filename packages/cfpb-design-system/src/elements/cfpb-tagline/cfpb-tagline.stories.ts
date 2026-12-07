/// <reference types="vite/client" />
import preview from '../../../../../.storybook/preview';
import { CfpbTagline } from './index.js';

CfpbTagline.init();

// The `isLarge` prop's attribute is `islarge`. The UI row uses that name. Type it.
const meta = preview.type<{ args: { islarge?: boolean } }>().meta({
  title: 'Web Components/cfpb-tagline',
  component: 'cfpb-tagline',
  tags: ['autodocs'],
  args: {
    'default-slot': 'An official website of the United States government.',
    islarge: false,
  },
  argTypes: {
    islarge: { control: 'boolean' },
  },
});

export const Default = meta.story();

export const Large = meta.story({
  args: { islarge: true },
});
