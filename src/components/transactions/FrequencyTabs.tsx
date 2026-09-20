import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import TransactionTab from './Tab';
import {selectFrequencies} from '../../store/user/user.slice';
import {useAppSelector} from '../../utils/hooks/hooks.utils';
import TransactionsTable from './transactions-table.component';
import {Account, UserType} from '../../store/user/user.types';
import {Dispatch} from 'react';

type Props = {
  setCurrentTransaction: React.Dispatch<
    React.SetStateAction<UserType['transactions'][0] | undefined>
  >;
  account: Account;
  frequencyTab: number;
  setFrequencyTab: Dispatch<React.SetStateAction<number>>;
};

export default function FrequencyTabs({
  setCurrentTransaction,
  account,
  frequencyTab,
  setFrequencyTab,
}: Props) {
  const frequencies = Array.from(useAppSelector(selectFrequencies));

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setFrequencyTab(newValue);
  };

  return (
    <Box sx={{width: '100%'}}>
      <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
        <Tabs
          allowScrollButtonsMobile
          aria-label={'frequency-tabs'}
          onChange={handleChange}
          scrollButtons="auto"
          value={frequencyTab}
          variant="scrollable"
        >
          {frequencies.map((frequency, index) => (
            <Tab
              aria-controls={`frequency-tabpanel-${index}`}
              id={`frequency-tab-${index}`}
              key={frequency}
              label={frequency}
              sx={{textTransform: 'capitalize'}}
            />
          ))}
        </Tabs>
      </Box>
      {frequencies.map((frequency, index) => (
        <TransactionTab
          idPrefix="frequency"
          index={index}
          key={frequency}
          value={frequencyTab}
        >
          <TransactionsTable
            setCurrentTransaction={setCurrentTransaction}
            account={account}
            frequency={frequency}
          />
        </TransactionTab>
      ))}
    </Box>
  );
}
