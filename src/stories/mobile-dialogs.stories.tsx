// eslint-disable-next-line node/no-unpublished-import
import type {Meta, StoryObj} from '@storybook/react';
import AddAccountForm from '../components/accounts/add-account-form.component';
import AddTargetForm from '../components/targets/add-target-form.component';
import AddTransactionForm from '../components/transactions/add-transaction-form.component';
import StoryProvider from './story-provider';

const meta: Meta = {
  parameters: {
    layout: 'fullscreen',
    viewport: {defaultViewport: 'mobile1'},
  },
  title: 'App/Mobile dialogs',
};

export default meta;
type Story = StoryObj;

export const AddAccount: Story = {
  render: () => (
    <StoryProvider initialEntries={['/accounts']}>
      <AddAccountForm setShowAddAccountForm={() => undefined} />
    </StoryProvider>
  ),
};

export const AddTarget: Story = {
  render: () => (
    <StoryProvider initialEntries={['/targets']}>
      <AddTargetForm
        enhancedTargets={[]}
        setShowAddTargetForm={() => undefined}
      />
    </StoryProvider>
  ),
};

export const AddTransaction: Story = {
  render: () => (
    <StoryProvider initialEntries={['/transactions']}>
      <AddTransactionForm setShowAddTransactionForm={() => undefined} />
    </StoryProvider>
  ),
};
