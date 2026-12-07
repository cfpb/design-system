/// <reference types="vite/client" />
import preview from '../../../../../.storybook/preview';
import { CfpbAlert } from './index.js';
import { CfpbLink } from '../cfpb-link/index.js';
import { CfpbList } from '../cfpb-list/index.js';

CfpbAlert.init();
// Alerts can slot a list of links below the explanation
CfpbLink.init();
CfpbList.init();

// The icon each status renders
const statusIcons = {
  info: 'warning-round',
  warning: 'warning-round',
  success: 'approved-round',
  error: 'error-round',
  loading: 'update',
};

const meta = preview.meta({
  title: 'Web Components/cfpb-alert',
  component: 'cfpb-alert',
  tags: ['autodocs'],
  args: {
    status: 'info',
    message: 'Information alert',
    // Use `<span>` instead of `<p>` because slotted content stays in light DOM. And `<span>` gives the correct spacing.
    'default-slot':
      '<span>You can also add an explanation to the alert.</span>',
  },
  argTypes: {
    status: {
      control: 'select',
      options: Object.keys(statusIcons),
    },
  },
});

export const Information = meta.story();

export const MessageOnly = meta.story({
  args: {
    message: 'Message only',
    'default-slot': '',
  },
});

export const WithLinks = meta.story({
  args: {
    'default-slot': `<span>This is the explanation of the alert.</span>
 <cfpb-list gap="compact">
        <cfpb-link link-variant="nav-right">
          <a href="#"> This is a link below the explanation</a>
        </cfpb-link>
        <cfpb-link link-variant="external">
          <a href="#"> This is an external link</a>
        </cfpb-link>
      </cfpb-list> `,
  },
});

export const Success = meta.story({
  args: {
    status: 'success',
    message: '11 results',
    'default-slot':
      '<span>This is an optional explanation of the success message.</span>',
  },
});

export const Warning = meta.story({
  args: {
    status: 'warning',
    message: 'No results found',
    'default-slot':
      '<span>This is an optional explanation of the warning.</span>',
  },
});

export const Error = meta.story({
  args: {
    status: 'error',
    message: 'There was a problem with your submission',
    'default-slot':
      '<span>This is an optional explanation of the error.</span>',
  },
});

export const Loading = meta.story({
  args: {
    status: 'loading',
    message: 'Loading results',
    'default-slot':
      '<span>This is an optional explanation of the loading state.</span>',
  },
});
