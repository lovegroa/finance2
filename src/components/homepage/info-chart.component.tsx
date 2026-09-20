import {FC, useEffect, useMemo, useState} from 'react';
import LineChart from '../generic/line-chart.component';
import {Box, Grid, Slider, Stack, Typography} from '@mui/material';
import {useAppSelector} from '../../utils/hooks/hooks.utils';
import {selectAccounts, selectformatter} from '../../store/user/user.slice';
import {
  EnhancedTargets,
  generateLabels,
  getSpendingAccountId,
} from '../../utils/general/general.utils';
import {ChartDataset, Point} from 'chart.js';

type ChildProps = {
  currentTarget: EnhancedTargets;
};

export const InfoChart: FC<ChildProps> = ({currentTarget}) => {
  const {format} = useAppSelector(selectformatter);
  const accounts = useAppSelector(selectAccounts);

  const [sliderValue, setSliderValue] = useState<number>(1);

  const {balanceBegin, days, balanceDisposable, balanceEnd, cashPerDay} =
    currentTarget.total;
  const maxBalanceEnd = balanceDisposable + balanceEnd;

  const newBalanceEnd = maxBalanceEnd * sliderValue;
  const balanceDisposableDelta = balanceEnd - newBalanceEnd;
  const cpdDelta = days ? balanceDisposableDelta / days : 0;
  const cpd = cashPerDay + cpdDelta;

  const labels = useMemo(
    () =>
      generateLabels(
        currentTarget.total.dateEnd,
        currentTarget.total.dateBegin
      ),
    [currentTarget.total.dateBegin, currentTarget.total.dateEnd]
  );

  useEffect(() => {
    const nextValue = maxBalanceEnd ? balanceEnd / maxBalanceEnd : 0;
    setSliderValue(Math.min(1, Math.max(0, nextValue)));
  }, [balanceEnd, maxBalanceEnd]);

  function sliderHandler(_event: Event, value: number | number[]) {
    if (typeof value !== 'number') return;
    setSliderValue(Number(value));
  }

  const datasets = useMemo(() => {
    const updateDataset = (item: number, index: number) =>
      item + (cashPerDay - cpd) * (index + 1);
    const accountById = new Map(accounts.map(account => [account.id, account]));
    const spendingAccountId = getSpendingAccountId(accounts);
    const result: ChartDataset<'line', (number | Point | null)[]>[] = [
      {
        label: 'Total',
        data: currentTarget.total.dataset.map(updateDataset),
        fill: true,
        backgroundColor: 'rgba(44,24,47,0.14)',
        borderColor: 'rgba(44,24,47,1)',
        pointRadius: 0,
      },
    ];

    return result.concat(
      currentTarget.accounts.map(({name, dataset, id}) => {
        const account = id ? accountById.get(id) : undefined;
        const color = account?.color ?? '#7d6b80';

        return {
          label: name,
          data: id === spendingAccountId ? dataset.map(updateDataset) : dataset,
          fill: false,
          backgroundColor: `${color}33`,
          borderColor: color,
          pointRadius: 0,
        };
      })
    );
  }, [accounts, cashPerDay, cpd, currentTarget.accounts, currentTarget.total]);

  const balanceStats = [
    {label: 'Start balance', value: format(balanceBegin)},
    {label: 'Plan length', value: `${days} days`},
    {label: 'End balance', value: format(newBalanceEnd)},
  ];
  const spendingStats = [
    {label: 'Per day', value: format(cpd)},
    {label: 'Per week', value: format(cpd * 7)},
    {label: 'Per month', value: format((cpd * 365) / 12)},
  ];

  const renderStats = (stats: typeof balanceStats) => (
    <Grid container spacing={1.5}>
      {stats.map(stat => (
        <Grid item key={stat.label} xs={6} sm={4}>
          <Box
            sx={{
              bgcolor: 'background.default',
              borderRadius: 2,
              height: '100%',
              p: 1.5,
            }}
          >
            <Typography color="text.secondary" variant="body2">
              {stat.label}
            </Typography>
            <Typography fontWeight={700}>{stat.value}</Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <Stack spacing={2.5}>
      <LineChart labels={labels} datasets={datasets} />
      {renderStats(balanceStats)}

      <Box>
        <Stack
          alignItems="baseline"
          direction="row"
          justifyContent="space-between"
          sx={{mb: 0.5}}
        >
          <Typography component="h3" fontWeight={700}>
            Adjust your end balance
          </Typography>
          <Typography color="text.secondary" variant="body2">
            {format(newBalanceEnd)}
          </Typography>
        </Stack>
        <Slider
          aria-label="Planned end balance"
          getAriaValueText={value => format(maxBalanceEnd * value)}
          max={1}
          min={0}
          onChange={sliderHandler}
          step={0.01}
          sx={{py: 2}}
          value={sliderValue}
          valueLabelDisplay="auto"
          valueLabelFormat={value => format(maxBalanceEnd * value)}
        />
      </Box>

      <Box>
        <Typography component="h3" fontWeight={700} sx={{mb: 1.5}}>
          Available spending
        </Typography>
        {renderStats(spendingStats)}
      </Box>
    </Stack>
  );
};

export default InfoChart;
