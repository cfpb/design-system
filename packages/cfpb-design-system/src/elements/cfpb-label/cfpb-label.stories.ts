/// <reference types="vite/client" />
import preview from '../../../../../.storybook/preview';
import { CfpbLabel } from './index.js';

CfpbLabel.init();

const meta = preview.meta({
  title: 'Web Components/cfpb-label',
  component: 'cfpb-label',
  tags: ['autodocs'],
  args: {
    'label-slot': '<div>Email address</div>',
    'helper-slot': '<div>We will only use this to reply to you.</div>',
  },
});

export const Default = meta.story();

export const BlockHelper = meta.story({
  args: { block: true },
});

export const LabelOnly = meta.story({
  args: { 'helper-slot': '' },
});

export const ForAControl = meta.story({
  args: { for: 'email-input' },
});
