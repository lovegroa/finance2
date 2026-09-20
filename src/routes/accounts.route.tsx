import {useState} from 'react';

import {UserType} from '../store/user/user.types';
import {Container, Paper, Stack} from '@mui/material';

import AccountsTable from '../components/accounts/accounts-table.component';
import AddAccountForm from '../components/accounts/add-account-form.component';
import UpdateAccountForm from '../components/accounts/update-account-form.component';
import AccountsSummary from '../components/accounts/accounts-summary.component';
import PageHeader from '../components/generic/page-header.component';

const Accounts: React.FC = () => {
  const [showAddAccountForm, setShowAddAccountForm] = useState(false);
  const [currentAccount, setCurrentAccount] =
    useState<UserType['accounts'][0]>();

  return (
    <Container disableGutters maxWidth="lg">
      <PageHeader
        actionLabel="Add account"
        description="Track balances, limits, and the accounts used in your plan."
        onAction={() => setShowAddAccountForm(true)}
        title="Accounts"
      />

      <Stack spacing={2}>
        <Paper
          elevation={0}
          sx={{border: 1, borderColor: 'divider', overflow: 'hidden', p: 2}}
        >
          <AccountsSummary />
        </Paper>
        <Paper
          elevation={0}
          sx={{border: 1, borderColor: 'divider', overflow: 'hidden'}}
        >
          <AccountsTable setCurrentAccount={setCurrentAccount} />
        </Paper>
      </Stack>

      {showAddAccountForm ? (
        <AddAccountForm setShowAddAccountForm={setShowAddAccountForm} />
      ) : null}
      {currentAccount ? (
        <UpdateAccountForm
          currentAccount={currentAccount}
          setCurrentAccount={setCurrentAccount}
        />
      ) : null}
    </Container>
  );
};

export default Accounts;
