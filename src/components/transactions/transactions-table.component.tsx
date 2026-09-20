import {FC, Fragment, KeyboardEvent} from 'react';
import {useAppSelector} from '../../utils/hooks/hooks.utils';
import {
  Box,
  Chip,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Account,
  Frequency,
  Transaction,
  UserType,
} from '../../store/user/user.types';
import {selectTransactions, selectformatter} from '../../store/user/user.slice';
import {compareAsc, format as formatDate, parseISO} from 'date-fns';

type ChildProps = {
  setCurrentTransaction: React.Dispatch<
    React.SetStateAction<UserType['transactions'][0] | undefined>
  >;
  account: Account;
  frequency: Frequency;
};

const TransactionsTable: FC<ChildProps> = ({
  setCurrentTransaction,
  account,
  frequency,
}) => {
  const theme = useTheme();
  const isCompact = useMediaQuery(theme.breakpoints.down('md'));
  const transactions = useAppSelector(selectTransactions);
  const formatter = useAppSelector(selectformatter);

  const accountTransactions: Transaction[] = transactions.filter(
    transaction =>
      transaction.accountId === account.id &&
      transaction.frequency === frequency
  );

  accountTransactions.sort((a, b) => {
    const aDate = parseISO(a.startDate);
    const bDate = parseISO(b.startDate);
    const dateResult =
      frequency === 'monthly'
        ? aDate.getDate() - bDate.getDate()
        : compareAsc(aDate, bDate);

    return dateResult || a.name.localeCompare(b.name);
  });

  const amountLabel = (transaction: Transaction) =>
    `${transaction.transactionType === 'debit' ? '−' : '+'}${formatter.format(
      Math.abs(Number(transaction.amount))
    )}`;
  const dateLabel = (transaction: Transaction) => {
    const date = parseISO(transaction.startDate);
    return frequency === 'monthly'
      ? `Day ${date.getDate()}`
      : formatDate(date, 'd MMM yyyy');
  };
  const handleTransactionKeyDown = (
    event: KeyboardEvent<HTMLTableRowElement>,
    transaction: Transaction
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setCurrentTransaction(transaction);
    }
  };

  if (!accountTransactions.length) {
    return (
      <Box sx={{px: 2, py: 6, textAlign: 'center'}}>
        <Typography fontWeight={600}>No {frequency} transactions</Typography>
        <Typography color="text.secondary" variant="body2">
          Use “Add transaction” to create one for {account.name}.
        </Typography>
      </Box>
    );
  }

  if (isCompact) {
    return (
      <List
        aria-label={`${frequency} transactions for ${account.name}`}
        disablePadding
      >
        {accountTransactions.map(transaction => (
          <ListItemButton
            divider
            key={transaction.id}
            onClick={() => setCurrentTransaction(transaction)}
            sx={{px: 2, py: 1.5}}
          >
            <ListItemText
              primary={
                <Stack
                  alignItems="baseline"
                  direction="row"
                  justifyContent="space-between"
                  spacing={2}
                >
                  <Typography fontWeight={700}>{transaction.name}</Typography>
                  <Typography
                    color={
                      transaction.transactionType === 'debit'
                        ? 'error.main'
                        : 'success.main'
                    }
                    fontWeight={700}
                  >
                    {amountLabel(transaction)}
                  </Typography>
                </Stack>
              }
              secondary={
                <Stack
                  alignItems="center"
                  direction="row"
                  spacing={1}
                  sx={{mt: 0.75}}
                >
                  <Chip
                    label={transaction.frequency}
                    size="small"
                    sx={{textTransform: 'capitalize'}}
                    variant="outlined"
                  />
                  <Typography color="text.secondary" variant="body2">
                    {dateLabel(transaction)}
                  </Typography>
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
      <Table aria-label={`${frequency} transactions for ${account.name}`}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell align="right">Amount</TableCell>
            <TableCell align="right">Schedule</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <Fragment key={account.id}>
            {accountTransactions.map(transaction => (
              <TableRow
                hover
                key={transaction.id}
                onClick={() => setCurrentTransaction(transaction)}
                onKeyDown={event =>
                  handleTransactionKeyDown(event, transaction)
                }
                role="button"
                sx={{cursor: 'pointer'}}
                tabIndex={0}
              >
                <TableCell>{transaction.name}</TableCell>
                <TableCell
                  align="right"
                  sx={{
                    color:
                      transaction.transactionType === 'debit'
                        ? 'error.main'
                        : 'success.main',
                    fontWeight: 600,
                  }}
                >
                  {amountLabel(transaction)}
                </TableCell>
                <TableCell align="right">{dateLabel(transaction)}</TableCell>
              </TableRow>
            ))}
          </Fragment>
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TransactionsTable;
