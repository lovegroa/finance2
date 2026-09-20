import {useEffect, useState} from 'react';

import {Transaction} from '../store/user/user.types';
import {Button, Container, Paper, Stack, Typography} from '@mui/material';

import AddTransactionForm from '../components/transactions/add-transaction-form.component';
import UpdateTransactionForm from '../components/transactions/update-transaction-form.component';
import TransactionsAccountsTabs from '../components/transactions/TransactionsAccountsTabs';
import {selectAccounts} from '../store/user/user.slice';
import {useAppSelector} from '../utils/hooks/hooks.utils';
import PageHeader from '../components/generic/page-header.component';
import {useNavigate} from 'react-router-dom';

const Transactions: React.FC = () => {
  const [showAddTransactionForm, setShowAddTransactionForm] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState<Transaction>();
  const accounts = useAppSelector(selectAccounts);
  const [accountTab, setAccountTab] = useState(0);
  const [frequencyTab, setFrequencyTab] = useState(2);
  const navigate = useNavigate();

  useEffect(() => {
    if (accountTab >= accounts.length && accounts.length) {
      setAccountTab(0);
    }
  }, [accountTab, accounts.length]);

  return (
    <Container disableGutters maxWidth="lg">
      <PageHeader
        actionLabel={accounts.length ? 'Add transaction' : undefined}
        description="Manage recurring and one-off money movements by account."
        onAction={
          accounts.length ? () => setShowAddTransactionForm(true) : undefined
        }
        title="Transactions"
      />

      {accounts.length ? (
        <Paper
          elevation={0}
          sx={{border: 1, borderColor: 'divider', overflow: 'hidden'}}
        >
          <TransactionsAccountsTabs
            ariaLabel="Accounts tabs"
            accounts={accounts}
            setCurrentTransaction={setCurrentTransaction}
            accountTab={accountTab}
            frequencyTab={frequencyTab}
            setAccountTab={setAccountTab}
            setFrequencyTab={setFrequencyTab}
          />
        </Paper>
      ) : (
        <Stack
          alignItems="center"
          component={Paper}
          elevation={0}
          spacing={2}
          sx={{
            border: 1,
            borderColor: 'divider',
            minHeight: 280,
            justifyContent: 'center',
            p: 3,
            textAlign: 'center',
          }}
        >
          <Typography component="h2" variant="h3">
            Add an account first
          </Typography>
          <Typography color="text.secondary">
            Transactions need an account to keep your plan organised.
          </Typography>
          <Button onClick={() => navigate('/accounts')} variant="contained">
            Go to accounts
          </Button>
        </Stack>
      )}

      {showAddTransactionForm ? (
        <AddTransactionForm
          setShowAddTransactionForm={setShowAddTransactionForm}
        />
      ) : null}
      {currentTransaction ? (
        <UpdateTransactionForm
          currentTransaction={currentTransaction}
          setCurrentTransaction={setCurrentTransaction}
        />
      ) : null}
    </Container>
  );
};

export default Transactions;
