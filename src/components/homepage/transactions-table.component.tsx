import {
  Box,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {useAppDispatch, useAppSelector} from '../../utils/hooks/hooks.utils';
import {
  selectAccounts,
  selectEnhancedTargets,
  selectUserAuth,
  selectUserData,
  selectformatter,
} from '../../store/user/user.slice';
import {UserType} from '../../store/user/user.types';
import {actionUpdateUserData} from '../../store/user/user.action';
import {format as formatDate, parseISO} from 'date-fns';
import PaidIcon from '@mui/icons-material/Paid';
import {useMemo} from 'react';

type ChildProps = {
  targetId: string;
};

const TransactionsTable: React.FC<ChildProps> = ({targetId}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const targets = useAppSelector(selectEnhancedTargets).filter(
    ({_id}) => _id === targetId
  );

  const target = targets[0];
  const accounts = useAppSelector(selectAccounts);
  const userData = useAppSelector(selectUserData);
  const userAuth = useAppSelector(selectUserAuth);
  const {format} = useAppSelector(selectformatter);

  const dispatch = useAppDispatch();
  const accountById = useMemo(
    () => new Map(accounts.map(account => [account.id, account])),
    [accounts]
  );

  if (!target) {
    return (
      <Typography color="text.secondary">
        This target is no longer available.
      </Typography>
    );
  }

  const individualTransactions = target.total.transactions;

  const updateTransaction = (date: string, id: string) => {
    if (!userAuth) return;
    const newUserData = JSON.parse(JSON.stringify(userData)) as UserType;
    const index = newUserData.transactions.findIndex(transaction => {
      return transaction.id === id;
    });
    if (index === -1) return;
    newUserData.transactions[index].paidDates.push(date);
    dispatch(actionUpdateUserData(userAuth, newUserData));
  };

  const formattedDateHandler = (date: Date) => {
    return formatDate(date, 'EEE d MMM');
  };

  const formattedAmount = (
    amount: number,
    transactionType: 'debit' | 'credit'
  ) => `${transactionType === 'debit' ? '−' : '+'}${format(Math.abs(amount))}`;

  if (!individualTransactions.length) {
    return (
      <Box sx={{py: 6, textAlign: 'center'}}>
        <Typography fontWeight={600}>Nothing upcoming</Typography>
        <Typography color="text.secondary" variant="body2">
          Paid and future transactions will appear here.
        </Typography>
      </Box>
    );
  }

  if (isMobile) {
    return (
      <List disablePadding>
        {individualTransactions.map(transaction => {
          const accountName =
            accountById.get(transaction.accountId)?.name ?? 'Unknown account';

          return (
            <ListItem
              divider
              key={`${transaction.id}-${transaction.date}`}
              secondaryAction={
                <Tooltip title={`Mark ${transaction.name} as paid`}>
                  <IconButton
                    aria-label={`Mark ${transaction.name} as paid`}
                    color="primary"
                    onClick={() =>
                      updateTransaction(transaction.date, transaction.id)
                    }
                  >
                    <PaidIcon />
                  </IconButton>
                </Tooltip>
              }
              sx={{pl: 0, pr: 7, py: 1.25}}
            >
              <ListItemText
                primary={
                  <Stack
                    alignItems="baseline"
                    direction="row"
                    justifyContent="space-between"
                    spacing={1}
                  >
                    <Typography fontWeight={600}>{transaction.name}</Typography>
                    <Typography
                      color={
                        transaction.transactionType === 'debit'
                          ? 'error.main'
                          : 'success.main'
                      }
                      fontWeight={700}
                    >
                      {formattedAmount(
                        transaction.amount,
                        transaction.transactionType
                      )}
                    </Typography>
                  </Stack>
                }
                secondary={`${formattedDateHandler(
                  parseISO(transaction.date)
                )} · ${accountName}`}
              />
            </ListItem>
          );
        })}
      </List>
    );
  }

  return (
    <TableContainer sx={{maxHeight: 500}}>
      <Table aria-label="Upcoming transactions" size="small" stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Transaction</TableCell>
            <TableCell align="right">Amount</TableCell>
            <TableCell>Account</TableCell>
            <TableCell align="center">Paid</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {individualTransactions.map(transaction => {
            return (
              <TableRow key={`${transaction.id}-${transaction.date}`} hover>
                <TableCell>
                  {formattedDateHandler(parseISO(transaction.date))}
                </TableCell>
                <TableCell>{transaction.name}</TableCell>
                <TableCell
                  sx={{
                    color:
                      transaction.transactionType === 'debit'
                        ? 'error.main'
                        : 'success.main',
                    fontWeight: 600,
                  }}
                  align="right"
                >
                  {formattedAmount(
                    transaction.amount,
                    transaction.transactionType
                  )}
                </TableCell>
                <TableCell align="left">
                  {accountById.get(transaction.accountId)?.name ??
                    'Unknown account'}
                </TableCell>
                <TableCell align="center">
                  <Tooltip title={`Mark ${transaction.name} as paid`}>
                    <IconButton
                      aria-label={`Mark ${transaction.name} as paid`}
                      color="primary"
                      onClick={() =>
                        updateTransaction(transaction.date, transaction.id)
                      }
                    >
                      <PaidIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TransactionsTable;
