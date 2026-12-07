/// <reference types="vite/client" />
import { html } from 'lit';
import preview from '../../../../../.storybook/preview';
import { CfpbIcon } from './index.js';
import { iconControl } from '../../../../../.storybook/plugins/story-helpers';

CfpbIcon.init();

// `name` and `spin` never get assigned. Type them.
const meta = preview.type<{ args: { name?: string; spin?: boolean } }>().meta({
  title: 'Web Components/cfpb-icon',
  component: 'cfpb-icon',
  tags: ['autodocs'],
  args: {
    name: 'approved-round',
  },
  argTypes: {
    name: iconControl(),
  },
});

export const Default = meta.story();

export const Spinning = meta.story({
  args: { name: 'update', spin: true },
});

export const Colors = meta.story({
  render: (args) => html`
    <cfpb-icon name="${args.name}"></cfpb-icon>
    <cfpb-icon
      name="${args.name}"
      style="--icon-color: var(--gray)"
    ></cfpb-icon>
    <cfpb-icon name="${args.name}" style="--icon-color: var(--red)"></cfpb-icon>
    <cfpb-icon
      name="${args.name}"
      style="--icon-color: var(--gold)"
    ></cfpb-icon>
    <cfpb-icon
      name="${args.name}"
      style="--icon-color: var(--green)"
    ></cfpb-icon>
  `,
});

export const InheritsColorFromParent = meta.story({
  render: (args) => html`
    <span style="color: var(--pacific)">
      <cfpb-icon name="${args.name}"></cfpb-icon>
      Text and icon share one color.
    </span>
  `,
});
