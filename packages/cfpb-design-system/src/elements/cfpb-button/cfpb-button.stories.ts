/// <reference types="vite/client" />
import preview from '../../../../../.storybook/preview';
import { CfpbButton } from './index.js';
import { iconControl } from '../../../../../.storybook/plugins/story-helpers';

CfpbButton.init();

const meta = preview.meta({
  title: 'Web Components/cfpb-button',
  component: 'cfpb-button',
  tags: ['autodocs'],
  args: {
    variant: 'primary',
    'default-slot': 'Button label',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'warning'],
    },
    'icon-left': iconControl(),
    'icon-right': iconControl(),
  },
});

export const Primary = meta.story();

export const Secondary = meta.story({
  args: { variant: 'secondary' },
});

export const Warning = meta.story({
  args: { variant: 'warning' },
});

export const Disabled = meta.story({
  args: { disabled: true },
});

export const AsLink = meta.story({
  args: {
    href: '#',
    'style-as-link': true,
  },
});

export const WithIcon = meta.story({
  args: {
    'icon-right': 'download',
  },
});

export const WithSpinningIcon = meta.story({
  args: {
    'icon-left': 'update',
    'icon-left-spin': true,
  },
});
