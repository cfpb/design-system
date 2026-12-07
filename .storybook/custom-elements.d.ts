/**
 * Put every element into global `HTMLElementTagNameMap
 *
 * Web Components are plain JS. Storybook CSF 4 looks up the tag here
 * to type the story args.
 *
 * Add a line when you add a new Web Component.
 */
import type { CfpbAlert } from '../packages/cfpb-design-system/src/elements/cfpb-alert/index.js';
import type { CfpbButton } from '../packages/cfpb-design-system/src/elements/cfpb-button/index.js';
import type { CfpbCheckboxIcon } from '../packages/cfpb-design-system/src/elements/cfpb-checkbox-icon/index.js';
import type { CfpbExpandable } from '../packages/cfpb-design-system/src/elements/cfpb-expandable/index.js';
import type { CfpbFileUpload } from '../packages/cfpb-design-system/src/elements/cfpb-file-upload/index.js';
import type { CfpbFlagUsa } from '../packages/cfpb-design-system/src/elements/cfpb-flag-usa/index.js';
import type { CfpbFormAlert } from '../packages/cfpb-design-system/src/elements/cfpb-form-alert/index.js';
import type { CfpbFormChoice } from '../packages/cfpb-design-system/src/elements/cfpb-form-choice/index.js';
import type { CfpbFormSearch } from '../packages/cfpb-design-system/src/elements/cfpb-form-search';
import type { CfpbFormSearchInput } from '../packages/cfpb-design-system/src/elements/cfpb-form-search-input/index.js';
import type { CfpbIcon } from '../packages/cfpb-design-system/src/elements/cfpb-icon/index.js';
import type { CfpbIconText } from '../packages/cfpb-design-system/src/elements/cfpb-icon-text/index.js';
import type { CfpbLabel } from '../packages/cfpb-design-system/src/elements/cfpb-label/index.js';
import type { CfpbLink } from '../packages/cfpb-design-system/src/elements/cfpb-link/index.js';
import type { CfpbList } from '../packages/cfpb-design-system/src/elements/cfpb-list/index.js';
import type { CfpbListItem } from '../packages/cfpb-design-system/src/elements/cfpb-list-item/index.js';
import type { CfpbListbox } from '../packages/cfpb-design-system/src/elements/cfpb-listbox/index.js';
import type { CfpbListboxItem } from '../packages/cfpb-design-system/src/elements/cfpb-listbox-item/index.js';
import type { CfpbPagination } from '../packages/cfpb-design-system/src/elements/cfpb-pagination/index.js';
import type { CfpbSelect } from '../packages/cfpb-design-system/src/elements/cfpb-select/index.js';
import type { CfpbTagFilter } from '../packages/cfpb-design-system/src/elements/cfpb-tag-filter/index.js';
import type { CfpbTagTopic } from '../packages/cfpb-design-system/src/elements/cfpb-tag-topic/index.js';
import type { CfpbTagline } from '../packages/cfpb-design-system/src/elements/cfpb-tagline/index.js';

declare global {
  interface HTMLElementTagNameMap {
    'cfpb-alert': CfpbAlert;
    'cfpb-button': CfpbButton;
    'cfpb-checkbox-icon': CfpbCheckboxIcon;
    'cfpb-expandable': CfpbExpandable;
    'cfpb-file-upload': CfpbFileUpload;
    'cfpb-flag-usa': CfpbFlagUsa;
    'cfpb-form-alert': CfpbFormAlert;
    'cfpb-form-choice': CfpbFormChoice;
    'cfpb-form-search': CfpbFormSearch;
    'cfpb-form-search-input': CfpbFormSearchInput;
    'cfpb-icon': CfpbIcon;
    'cfpb-icon-text': CfpbIconText;
    'cfpb-label': CfpbLabel;
    'cfpb-link': CfpbLink;
    'cfpb-list': CfpbList;
    'cfpb-list-item': CfpbListItem;
    'cfpb-listbox': CfpbListbox;
    'cfpb-listbox-item': CfpbListboxItem;
    'cfpb-pagination': CfpbPagination;
    'cfpb-select': CfpbSelect;
    'cfpb-tag-filter': CfpbTagFilter;
    'cfpb-tag-topic': CfpbTagTopic;
    'cfpb-tagline': CfpbTagline;
  }
}

export {};
