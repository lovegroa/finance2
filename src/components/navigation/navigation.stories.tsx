// Button.stories.ts|tsx

// eslint-disable-next-line node/no-unpublished-import
import type {Meta, StoryObj} from '@storybook/react';

import Navigation from './navigation.component';
import StoryProvider from '../../stories/story-provider';
const meta: Meta<typeof Navigation> = {
  component: Navigation,
  parameters: {layout: 'fullscreen'},
};

export default meta;
type Story = StoryObj<typeof Navigation>;

/*
 *👇 Render functions are a framework specific feature to allow you control on how the component renders.
 * See https://storybook.js.org/docs/react/api/csf
 * to learn how to use render functions.
 */
export const Primary: Story = {
  render: () => (
    <StoryProvider>
      <Navigation />
    </StoryProvider>
  ),
};

export const Mobile: Story = {
  parameters: {viewport: {defaultViewport: 'mobile1'}},
  render: () => (
    <StoryProvider>
      <Navigation />
    </StoryProvider>
  ),
};
