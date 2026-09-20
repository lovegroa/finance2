import {FC} from 'react';
import {
  selectAccountTotals,
  selectCurrency,
  selectformatter,
} from '../../store/user/user.slice';
import {useAppSelector} from '../../utils/hooks/hooks.utils';
import {
  Box,
  Grid,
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

const AccountsSummary: FC = () => {
  const theme = useTheme();
  const isCompact = useMediaQuery(theme.breakpoints.down('md'));
  const {debit, credit, total} = useAppSelector(selectAccountTotals);
  const currency = useAppSelector(selectCurrency);
  const {format} = useAppSelector(selectformatter);

  const sections = [
    {
      label: 'Actual',
      values: [
        {label: 'Debit', value: debit.onlyCalculated},
        {label: 'Credit', value: credit.onlyCalculated},
        {label: 'Total', value: total.onlyCalculated},
      ],
    },
    {
      label: 'Available',
      values: [
        {
          label: 'Debit',
          value: debit.onlyCalculated - debit.onlyCalculatedLimit,
        },
        {
          label: 'Credit',
          value: credit.onlyCalculatedLimit - credit.onlyCalculated,
        },
        {
          label: 'Total',
          value:
            debit.onlyCalculated -
            debit.onlyCalculatedLimit +
            credit.onlyCalculatedLimit -
            credit.onlyCalculated,
        },
      ],
    },
  ];

  if (isCompact) {
    return (
      <Box>
        <Stack
          alignItems="baseline"
          direction="row"
          justifyContent="space-between"
          sx={{mb: 1.5}}
        >
          <Typography component="h2" variant="h3">
            Balance summary
          </Typography>
          <Typography color="text.secondary" variant="body2">
            {currency}
          </Typography>
        </Stack>
        <Grid container spacing={1.5}>
          {sections.map(section => (
            <Grid item key={section.label} xs={12} sm={6}>
              <Box
                sx={{
                  bgcolor: 'background.default',
                  borderRadius: 2,
                  height: '100%',
                  p: 2,
                }}
              >
                <Typography fontWeight={700} sx={{mb: 1}}>
                  {section.label}
                </Typography>
                <Stack spacing={0.75}>
                  {section.values.map(item => (
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      key={item.label}
                      spacing={2}
                    >
                      <Typography color="text.secondary" variant="body2">
                        {item.label}
                      </Typography>
                      <Typography
                        fontWeight={item.label === 'Total' ? 700 : 500}
                        variant="body2"
                      >
                        {format(item.value)}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  return (
    <TableContainer>
      <Table aria-label="Account balance summary" size="small">
        <TableHead>
          <TableRow>
            <TableCell></TableCell>
            <TableCell colSpan={3} align="center">
              Actual
            </TableCell>
            <TableCell colSpan={3} align="center">
              Available
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <strong>Currency</strong>
            </TableCell>
            <TableCell align="right">Debit</TableCell>
            <TableCell align="right">Credit</TableCell>
            <TableCell align="right">
              <strong>Total</strong>
            </TableCell>
            <TableCell align="right">Debit</TableCell>
            <TableCell align="right">Credit</TableCell>
            <TableCell align="right">
              <strong>Total</strong>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>{currency}</TableCell>
            <TableCell align="right">{format(debit.onlyCalculated)}</TableCell>
            <TableCell align="right">{format(credit.onlyCalculated)}</TableCell>
            <TableCell align="right">{format(total.onlyCalculated)}</TableCell>
            <TableCell align="right">
              {format(debit.onlyCalculated - debit.onlyCalculatedLimit)}
            </TableCell>
            <TableCell align="right">
              {format(credit.onlyCalculatedLimit - credit.onlyCalculated)}
            </TableCell>
            <TableCell align="right">
              {format(
                debit.onlyCalculated -
                  debit.onlyCalculatedLimit +
                  credit.onlyCalculatedLimit -
                  credit.onlyCalculated
              )}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default AccountsSummary;
