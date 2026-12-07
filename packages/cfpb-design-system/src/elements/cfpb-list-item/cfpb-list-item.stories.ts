/// <reference types='vite/client' />
import preview from '../../../../../.storybook/preview';
import { CfpbListItem } from './index.js';
import { CfpbLink } from '../cfpb-link/index.js';

CfpbListItem.init();
CfpbLink.init();

const meta = preview.meta({
  title: 'Web Components/cfpb-list-item',
  component: 'cfpb-list-item',
  tags: ['autodocs'],
  args: {
    'default-slot': 'List item content',
  },
});

export const Default = meta.story();

export const WithMarkup = meta.story({
  args: {
    'default-slot':
      '<cfpb-link><a href="#">A link inside a list item</a></cfpb-link>',
  },
});
