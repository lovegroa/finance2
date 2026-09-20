import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import TransactionTab from './Tab';
import {Account, Transaction} from '../../store/user/user.types';
import FrequencyTabs from './FrequencyTabs';
import {Dispatch} from 'react';

type Props = {
  accounts: Account[];
  ariaLabel: string;
  setCurrentTransaction: React.Dispatch<
    React.SetStateAction<Transaction | undefined>
  >;
  accountTab: number;
  setAccountTab: Dispatch<React.SetStateAction<number>>;
  frequencyTab: number;
  setFrequencyTab: Dispatch<React.SetStateAction<number>>;
};

export default function TransactionsAccountsTabs({
  accounts,
  ariaLabel,
  setCurrentTransaction,
  accountTab,
  frequencyTab,
  setAccountTab,
  setFrequencyTab,
}: Props) {
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setAccountTab(newValue);
  };

  return (
    <Box sx={{width: '100%'}}>
      <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
        <Tabs
          allowScrollButtonsMobile
          aria-label={ariaLabel}
          onChange={handleChange}
          scrollButtons="auto"
          value={accountTab}
          variant="scrollable"
        >
          {accounts.map(({name, id}, index) => (
            <Tab
              aria-controls={`account-tabpanel-${index}`}
              id={`account-tab-${index}`}
              key={id}
              label={name}
            />
          ))}
        </Tabs>
      </Box>
      {accounts.map((account, index) => (
        <TransactionTab
          idPrefix="account"
          index={index}
          key={account.id}
          value={accountTab}
        >
          <FrequencyTabs
            setCurrentTransaction={setCurrentTransaction}
            account={account}
            frequencyTab={frequencyTab}
            setFrequencyTab={setFrequencyTab}
          />
        </TransactionTab>
      ))}
    </Box>
  );
}
