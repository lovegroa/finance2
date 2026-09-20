import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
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
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {Dispatch, SetStateAction, useId} from 'react';
import {IndividualTransaction} from '../../utils/general/general.utils';
import {useAppSelector} from '../../utils/hooks/hooks.utils';
import {selectformatter} from '../../store/user/user.slice';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

type ChildProps = {
  setTransactions: Dispatch<
    SetStateAction<IndividualTransaction[] | undefined>
  >;
  transactions: IndividualTransaction[] | undefined;
};

const TargetTransactionsLightbox: React.FC<ChildProps> = ({
  setTransactions,
  transactions,
}) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const {format} = useAppSelector(selectformatter);
  const titleId = useId();

  const amountLabel = (transaction: IndividualTransaction) =>
    `${transaction.transactionType === 'debit' ? '−' : '+'}${format(
      Math.abs(transaction.amount)
    )}`;

  return (
    <Dialog
      aria-labelledby={titleId}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="md"
      open={transactions !== undefined}
      onClose={() => setTransactions(undefined)}
    >
      <DialogTitle component="div" id={titleId}>
        <Stack
          alignItems="center"
          direction="row"
          justifyContent="space-between"
          spacing={2}
        >
          <Typography component="h2" variant="h3">
            Target transactions
          </Typography>
          <IconButton
            aria-label="Close target transactions"
            onClick={() => setTransactions(undefined)}
          >
            <CloseRoundedIcon />
          </IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent dividers sx={{p: {xs: 0, sm: 2}}}>
        {!transactions?.length ? (
          <Box sx={{p: 4, textAlign: 'center'}}>
            <Typography fontWeight={600}>No transactions</Typography>
            <Typography color="text.secondary" variant="body2">
              There are no transactions in this part of the target.
            </Typography>
          </Box>
        ) : fullScreen ? (
          <List disablePadding>
            {transactions.map(transaction => (
              <ListItem
                divider
                key={`${transaction.id}-${transaction.date}`}
                sx={{px: 2, py: 1.25}}
              >
                <ListItemText
                  primary={
                    <Stack
                      alignItems="baseline"
                      direction="row"
                      justifyContent="space-between"
                      spacing={2}
                    >
                      <Typography fontWeight={600}>
                        {transaction.name}
                      </Typography>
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
                  secondary={transaction.date}
                />
              </ListItem>
            ))}
          </List>
        ) : (
          <TableContainer>
            <Table aria-label="Target transactions" size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell align="right">Amount</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactions.map(transaction => (
                  <TableRow key={`${transaction.id}-${transaction.date}`}>
                    <TableCell>{transaction.date}</TableCell>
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default TargetTransactionsLightbox;
