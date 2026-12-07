/// <reference types="vite/client" />
import { fn, mocked, userEvent, expect } from 'storybook/test';
import preview from '../../../../../.storybook/preview';
import { CfpbTagFilter } from './index.js';

CfpbTagFilter.init();

const meta = preview.meta({
  title: 'Web Components/cfpb-tag-filter',
  component: 'cfpb-tag-filter',
  tags: ['autodocs'],
  args: {
    'default-slot': 'Tag label',
    'item-click-event': fn(),
  },
});

export const Default = meta.story({
  play: async ({ args, canvasElement }) => {
    const tagFilter = canvasElement.querySelector(
      'cfpb-tag-filter',
    ) as CfpbTagFilter;

    const button = tagFilter.shadowRoot!.querySelector(
      'button',
    ) as HTMLButtonElement;
    await userEvent.click(button);

    await expect(mocked(args['item-click-event'])).toHaveBeenCalledOnce();
  },
});
