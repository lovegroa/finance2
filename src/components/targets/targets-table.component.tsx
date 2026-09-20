import {
  FC,
  Fragment,
  KeyboardEvent,
  MouseEvent,
  useMemo,
  useState,
} from 'react';
import EditIcon from '@mui/icons-material/Edit';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import {
  selectEnhancedTargets,
  selectTargets,
  selectformatter,
} from '../../store/user/user.slice';
import {useAppSelector} from '../../utils/hooks/hooks.utils';
import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {UserType} from '../../store/user/user.types';
import {IndividualTransaction} from '../../utils/general/general.utils';
import TargetTransactionsLightbox from './target-transactions-lightbox.component';

type ChildProps = {
  setCurrentTarget: React.Dispatch<
    React.SetStateAction<UserType['targets'][0] | undefined>
  >;
};

const TargetsTable: FC<ChildProps> = ({setCurrentTarget}) => {
  const theme = useTheme();
  const isCompact = useMediaQuery(theme.breakpoints.down('md'));
  const enhancedTargets = useAppSelector(selectEnhancedTargets);
  const targets = useAppSelector(selectTargets);
  const {format} = useAppSelector(selectformatter);
  const [expandedTargetId, setExpandedTargetId] = useState<string>();
  const [transactions, setTransactions] = useState<IndividualTransaction[]>();
  const targetById = useMemo(
    () => new Map(targets.map(target => [target._id, target])),
    [targets]
  );

  const editTarget = (event: MouseEvent, targetId: string) => {
    event.stopPropagation();
    setCurrentTarget(targetById.get(targetId));
  };

  const showTransactions = (
    event: MouseEvent,
    targetTransactions: IndividualTransaction[]
  ) => {
    event.stopPropagation();
    setTransactions(targetTransactions);
  };
  const toggleTarget = (targetId: string) => {
    setExpandedTargetId(expandedTargetId === targetId ? undefined : targetId);
  };
  const handleTargetKeyDown = (
    event: KeyboardEvent<HTMLTableRowElement>,
    targetId: string
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleTarget(targetId);
    }
  };

  const renderTransactionDialog = () => (
    <TargetTransactionsLightbox
      setTransactions={setTransactions}
      transactions={transactions}
    />
  );

  if (isCompact) {
    return (
      <>
        {renderTransactionDialog()}
        <Stack divider={<Divider flexItem />}>
          {enhancedTargets.map(({total, accounts, _id}) => (
            <Accordion
              disableGutters
              elevation={0}
              expanded={expandedTargetId === _id}
              key={_id}
              onChange={(_event, expanded) =>
                setExpandedTargetId(expanded ? _id : undefined)
              }
              square
              sx={{
                '&::before': {display: 'none'},
                px: {xs: 0.5, sm: 1},
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreRoundedIcon />}
                sx={{
                  minHeight: 84,
                  '& .MuiAccordionSummary-content': {my: 1.5, minWidth: 0},
                }}
              >
                <Box sx={{minWidth: 0, pr: 1, width: '100%'}}>
                  <Stack
                    alignItems="flex-start"
                    direction="row"
                    justifyContent="space-between"
                    spacing={1}
                  >
                    <Box sx={{minWidth: 0}}>
                      <Typography fontWeight={700} noWrap>
                        Target ending {total.dateEnd.toLocaleDateString()}
                      </Typography>
                      <Typography color="text.secondary" variant="body2">
                        {total.dateBegin.toLocaleDateString()} –{' '}
                        {total.dateEnd.toLocaleDateString()}
                      </Typography>
                    </Box>
                    <Typography
                      color="primary.main"
                      fontWeight={700}
                      sx={{whiteSpace: 'nowrap'}}
                    >
                      {format(total.cashPerDay)}/day
                    </Typography>
                  </Stack>
                </Box>
              </AccordionSummary>
              <AccordionDetails sx={{pb: 2.5, pt: 0}}>
                <Grid container spacing={1.25}>
                  {[
                    {label: 'Start balance', value: total.balanceBegin},
                    {label: 'End balance', value: total.balanceEnd},
                    {label: 'Credits', value: total.totalCredit},
                    {label: 'Debits', value: total.totalDebit},
                    {
                      label: 'Disposable',
                      value: total.balanceDisposable,
                    },
                  ].map(metric => (
                    <Grid item key={metric.label} xs={6}>
                      <Box
                        sx={{
                          bgcolor: 'background.default',
                          borderRadius: 2,
                          p: 1.25,
                        }}
                      >
                        <Typography color="text.secondary" variant="body2">
                          {metric.label}
                        </Typography>
                        <Typography fontWeight={700}>
                          {format(metric.value)}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                  <Grid item xs={6}>
                    <Box
                      sx={{
                        bgcolor: 'background.default',
                        borderRadius: 2,
                        p: 1.25,
                      }}
                    >
                      <Typography color="text.secondary" variant="body2">
                        Duration
                      </Typography>
                      <Typography fontWeight={700}>
                        {total.days} days
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>

                {accounts.length ? (
                  <Box sx={{mt: 2}}>
                    <Typography fontWeight={700} sx={{mb: 1}}>
                      Account breakdown
                    </Typography>
                    <Stack divider={<Divider flexItem />} spacing={0}>
                      {accounts.map(account => (
                        <Stack
                          alignItems="center"
                          direction="row"
                          justifyContent="space-between"
                          key={account.id ?? account.name}
                          spacing={2}
                          sx={{py: 1}}
                        >
                          <Box>
                            <Typography fontWeight={600}>
                              {account.name}
                            </Typography>
                            <Typography color="text.secondary" variant="body2">
                              {format(account.cashPerDay)}/day
                            </Typography>
                          </Box>
                          <Typography fontWeight={600}>
                            {format(account.balanceEnd)}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Box>
                ) : null}

                <Stack direction="row" spacing={1} sx={{mt: 2}}>
                  <IconButton
                    aria-label={`Edit target ending ${total.dateEnd.toLocaleDateString()}`}
                    onClick={event => editTarget(event, _id)}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    aria-label={`View transactions for target ending ${total.dateEnd.toLocaleDateString()}`}
                    onClick={event =>
                      showTransactions(event, total.transactions)
                    }
                  >
                    <ReceiptLongRoundedIcon />
                  </IconButton>
                </Stack>
              </AccordionDetails>
            </Accordion>
          ))}
        </Stack>
      </>
    );
  }

  return (
    <>
      {renderTransactionDialog()}
      <TableContainer sx={{overflowX: 'auto'}}>
        <Table aria-label="Targets" stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Start Date</strong>
              </TableCell>
              <TableCell>
                <strong>End Date</strong>
              </TableCell>
              <TableCell>
                <strong>Name</strong>
              </TableCell>
              <TableCell>
                <strong>Initial Balance</strong>
              </TableCell>
              <TableCell>
                <strong>End Balance</strong>
              </TableCell>
              <TableCell>
                <strong>Cash Per Day</strong>
              </TableCell>
              <TableCell>
                <strong>Credits</strong>
              </TableCell>
              <TableCell>
                <strong>Debits</strong>
              </TableCell>
              <TableCell>
                <strong>Disposable income</strong>
              </TableCell>
              <TableCell>
                <strong>Days</strong>
              </TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {enhancedTargets.map(({total, accounts, _id}) => {
              return (
                <Fragment key={_id}>
                  <TableRow
                    aria-expanded={expandedTargetId === _id}
                    hover
                    selected={expandedTargetId === _id}
                    onClick={() => toggleTarget(_id)}
                    onKeyDown={event => handleTargetKeyDown(event, _id)}
                    role="button"
                    sx={{cursor: 'pointer'}}
                    tabIndex={0}
                  >
                    <TableCell>
                      {total.dateBegin.toLocaleDateString()}
                    </TableCell>
                    <TableCell>{total.dateEnd.toLocaleDateString()}</TableCell>
                    <TableCell>
                      Target ending {total.dateEnd.toLocaleDateString()}
                    </TableCell>
                    <TableCell>{format(total.balanceBegin)}</TableCell>
                    <TableCell>{format(total.balanceEnd)}</TableCell>
                    <TableCell>{format(total.cashPerDay)}</TableCell>
                    <TableCell
                      onClick={event =>
                        showTransactions(event, total.transactions)
                      }
                      sx={{cursor: 'pointer', textDecoration: 'underline'}}
                    >
                      {format(total.totalCredit)}
                    </TableCell>
                    <TableCell
                      onClick={event =>
                        showTransactions(event, total.transactions)
                      }
                      sx={{cursor: 'pointer', textDecoration: 'underline'}}
                    >
                      {format(total.totalDebit)}
                    </TableCell>
                    <TableCell>{format(total.balanceDisposable)}</TableCell>
                    <TableCell>{total.days}</TableCell>
                    <TableCell>
                      <IconButton
                        aria-label={`Edit target ending ${total.dateEnd.toLocaleDateString()}`}
                        onClick={event => editTarget(event, _id)}
                      >
                        <EditIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                  {expandedTargetId === _id
                    ? accounts.map(account => (
                        <TableRow
                          key={account.id ?? account.name}
                          sx={{bgcolor: 'background.default'}}
                        >
                          <TableCell />
                          <TableCell />
                          <TableCell>{account.name}</TableCell>
                          <TableCell>{format(account.balanceBegin)}</TableCell>
                          <TableCell>{format(account.balanceEnd)}</TableCell>
                          <TableCell>{format(account.cashPerDay)}</TableCell>
                          <TableCell
                            onClick={event =>
                              showTransactions(event, account.transactions)
                            }
                            sx={{
                              cursor: 'pointer',
                              textDecoration: 'underline',
                            }}
                          >
                            {format(account.totalCredit)}
                          </TableCell>
                          <TableCell
                            onClick={event =>
                              showTransactions(event, account.transactions)
                            }
                            sx={{
                              cursor: 'pointer',
                              textDecoration: 'underline',
                            }}
                          >
                            {format(account.totalDebit)}
                          </TableCell>
                          <TableCell>
                            {format(account.balanceDisposable)}
                          </TableCell>
                          <TableCell>{account.days}</TableCell>
                          <TableCell />
                        </TableRow>
                      ))
                    : null}
                </Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default TargetsTable;
