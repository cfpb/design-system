/// <reference types="vite/client" />
import preview from '../../../../../.storybook/preview';
import { CfpbCheckboxIcon } from './index.js';

CfpbCheckboxIcon.init();

const meta = preview.meta({
  title: 'Web Components/cfpb-checkbox-icon',
  component: 'cfpb-checkbox-icon',
  tags: ['autodocs'],
  argTypes: {
    validation: {
      control: 'select',
      options: ['', 'error', 'warning', 'success'],
    },
  },
});

export const Unchecked = meta.story();

export const Checked = meta.story({
  args: { checked: true },
});

export const Borderless = meta.story({
  args: { checked: true, borderless: true },
});

export const Disabled = meta.story({
  args: { disabled: true },
});

export const ValidationError = meta.story({
  args: { validation: 'error' },
});

export const ValidationWarning = meta.story({
  args: { validation: 'warning' },
});

export const ValidationSuccess = meta.story({
  args: { validation: 'success' },
});
