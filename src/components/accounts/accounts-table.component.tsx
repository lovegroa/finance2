import {FC, KeyboardEvent} from 'react';
import {selectAccounts, selectformatter} from '../../store/user/user.slice';
import {useAppSelector} from '../../utils/hooks/hooks.utils';
import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Box,
  Chip,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import {UserType} from '../../store/user/user.types';

type ChildProps = {
  setCurrentAccount: React.Dispatch<
    React.SetStateAction<UserType['accounts'][0] | undefined>
  >;
};

const AccountsTable: FC<ChildProps> = ({setCurrentAccount}) => {
  const theme = useTheme();
  const isCompact = useMediaQuery(theme.breakpoints.down('md'));
  const accounts = useAppSelector(selectAccounts);
  const {format} = useAppSelector(selectformatter);
  const sortedAccounts = [...accounts].sort((accountA, accountB) => {
    if (accountA.isPriority !== accountB.isPriority) {
      return accountA.isPriority ? -1 : 1;
    }
    return accountA.name.localeCompare(accountB.name);
  });
  const handleAccountKeyDown = (
    event: KeyboardEvent<HTMLTableRowElement>,
    account: UserType['accounts'][0]
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setCurrentAccount(account);
    }
  };

  if (!accounts.length) {
    return (
      <Box sx={{px: 2, py: 6, textAlign: 'center'}}>
        <Typography fontWeight={600}>No accounts yet</Typography>
        <Typography color="text.secondary" variant="body2">
          Add an account to begin tracking balances.
        </Typography>
      </Box>
    );
  }

  if (isCompact) {
    return (
      <List aria-label="Accounts" disablePadding>
        {sortedAccounts.map(account => (
          <ListItemButton
            divider
            key={account.id}
            onClick={() => setCurrentAccount(account)}
            sx={{alignItems: 'flex-start', px: 2, py: 1.5}}
          >
            <Box
              aria-hidden="true"
              sx={{
                bgcolor: account.color,
                borderRadius: '50%',
                flex: '0 0 auto',
                height: 12,
                mr: 1.5,
                mt: 0.75,
                width: 12,
              }}
            />
            <ListItemText
              primary={
                <Stack
                  alignItems="baseline"
                  direction="row"
                  justifyContent="space-between"
                  spacing={2}
                >
                  <Typography fontWeight={700}>{account.name}</Typography>
                  <Typography
                    color={
                      account.accountType === 'credit'
                        ? 'error.main'
                        : 'text.primary'
                    }
                    fontWeight={700}
                  >
                    {format(Number(account.balance))}
                  </Typography>
                </Stack>
              }
              secondary={
                <Stack
                  direction="row"
                  flexWrap="wrap"
                  gap={0.75}
                  sx={{mt: 0.75}}
                >
                  <Chip
                    label={
                      account.accountType === 'credit'
                        ? 'Credit account'
                        : 'Debit account'
                    }
                    size="small"
                    variant="outlined"
                  />
                  {account.includeInCalculations ? (
                    <Chip label="In plan" size="small" />
                  ) : null}
                  {account.isPriority ? (
                    <Chip color="primary" label="Priority" size="small" />
                  ) : null}
                </Stack>
              }
              secondaryTypographyProps={{component: 'div'}}
            />
          </ListItemButton>
        ))}
      </List>
    );
  }

  return (
    <TableContainer>
      <Table aria-label="Accounts">
        <TableHead>
          <TableRow>
            <TableCell>Account</TableCell>
            <TableCell align="right">Balance</TableCell>
            <TableCell align="center">In plan</TableCell>
            <TableCell align="center">Priority</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedAccounts.map(account => (
            <TableRow
              hover
              key={account.id}
              onClick={() => setCurrentAccount(account)}
              onKeyDown={event => handleAccountKeyDown(event, account)}
              role="button"
              sx={{cursor: 'pointer'}}
              tabIndex={0}
            >
              <TableCell>
                <Stack alignItems="center" direction="row" spacing={1.5}>
                  <Box
                    aria-hidden="true"
                    sx={{
                      bgcolor: account.color,
                      borderRadius: '50%',
                      height: 10,
                      width: 10,
                    }}
                  />
                  <Typography>{account.name}</Typography>
                </Stack>
              </TableCell>
              <TableCell
                sx={{
                  color:
                    account.accountType === 'credit'
                      ? 'error.main'
                      : 'text.primary',
                  fontWeight: 600,
                }}
                align="right"
              >
                {format(Number(account.balance))}
              </TableCell>
              <TableCell align="center">
                {account.includeInCalculations ? (
                  <DoneIcon aria-label="Included in calculations" />
                ) : null}
              </TableCell>
              <TableCell align="center">
                {account.isPriority ? (
                  <DoneIcon aria-label="Priority account" />
                ) : null}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default AccountsTable;
