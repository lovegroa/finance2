// Button.stories.ts|tsx

// eslint-disable-next-line node/no-unpublished-import
import type {Meta, StoryObj} from '@storybook/react';

import TargetTransactionsLightbox from './target-transactions-lightbox.component';
import StoryProvider from '../../stories/story-provider';
const meta: Meta<typeof TargetTransactionsLightbox> = {
  component: TargetTransactionsLightbox,
  parameters: {layout: 'fullscreen'},
};

export default meta;
type Story = StoryObj<typeof TargetTransactionsLightbox>;

/*
 *👇 Render functions are a framework specific feature to allow you control on how the component renders.
 * See https://storybook.js.org/docs/react/api/csf
 * to learn how to use render functions.
 */
export const Primary: Story = {
  render: () => (
    <StoryProvider>
      <TargetTransactionsLightbox
        setTransactions={() => undefined}
        transactions={[
          {
            accountId: 'current-account',
            amount: 1250,
            date: '2026-10-01',
            id: 'rent',
            name: 'Rent',
            transactionType: 'debit',
          },
          {
            accountId: 'current-account',
            amount: 2600,
            date: '2026-10-03',
            id: 'salary',
            name: 'Salary',
            transactionType: 'credit',
          },
        ]}
      />
    </StoryProvider>
  ),
};

export const Mobile: Story = {
  ...Primary,
  parameters: {viewport: {defaultViewport: 'mobile1'}},
};
