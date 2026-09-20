// eslint-disable-next-line node/no-unpublished-import
import type {Meta, StoryObj} from '@storybook/react';
import App from './App';
import StoryProvider from './stories/story-provider';

const meta: Meta<typeof App> = {
  component: App,
  parameters: {
    layout: 'fullscreen',
  },
  title: 'App/Responsive routes',
};

export default meta;
type Story = StoryObj<typeof App>;

const mobileViewport = {
  viewport: {
    defaultViewport: 'mobile1',
  },
};

export const DashboardMobile: Story = {
  parameters: mobileViewport,
  render: () => (
    <StoryProvider initialEntries={['/']}>
      <App />
    </StoryProvider>
  ),
};

export const AccountsMobile: Story = {
  parameters: mobileViewport,
  render: () => (
    <StoryProvider initialEntries={['/accounts']}>
      <App />
    </StoryProvider>
  ),
};

export const TargetsMobile: Story = {
  parameters: mobileViewport,
  render: () => (
    <StoryProvider initialEntries={['/targets']}>
      <App />
    </StoryProvider>
  ),
};

export const TransactionsMobile: Story = {
  parameters: mobileViewport,
  render: () => (
    <StoryProvider initialEntries={['/transactions']}>
      <App />
    </StoryProvider>
  ),
};

export const SignInMobile: Story = {
  parameters: mobileViewport,
  render: () => (
    <StoryProvider authenticated={false} initialEntries={['/sign-in']}>
      <App />
    </StoryProvider>
  ),
};

export const SignUpMobile: Story = {
  parameters: mobileViewport,
  render: () => (
    <StoryProvider authenticated={false} initialEntries={['/sign-up']}>
      <App />
    </StoryProvider>
  ),
};

export const DashboardDesktop: Story = {
  render: () => (
    <StoryProvider initialEntries={['/']}>
      <App />
    </StoryProvider>
  ),
};
