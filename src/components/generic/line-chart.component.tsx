import {
  Chart,
  ChartData,
  ChartDataset,
  ChartOptions,
  Point,
  registerables,
} from 'chart.js';
import {Line} from 'react-chartjs-2';
Chart.register(...registerables);
import 'chartjs-adapter-date-fns';
import {enGB} from 'date-fns/locale';
import {FC} from 'react';
import {Box, useMediaQuery, useTheme} from '@mui/material';

type ChildProps = {
  labels: Date[];
  datasets: ChartDataset<'line', (number | Point | null)[]>[];
};

const LineChart: FC<ChildProps> = ({labels, datasets}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const data: ChartData<'line'> = {
    labels: labels,
    datasets: datasets,
  };

  const options: ChartOptions<'line'> = {
    maintainAspectRatio: false,
    responsive: true,
    interaction: {
      intersect: false,
      mode: 'index',
    },
    plugins: {
      legend: {
        display: datasets.length <= 5,
        labels: {
          boxHeight: 8,
          boxWidth: 8,
          usePointStyle: true,
        },
        position: 'bottom',
      },
    },
    scales: {
      x: {
        type: 'time',
        adapters: {
          date: {
            locale: enGB,
          },
        },
        ticks: {
          maxRotation: 0,
          maxTicksLimit: isMobile ? 5 : 10,
        },
      },
      y: {
        suggestedMin: 0,
        ticks: {
          maxTicksLimit: isMobile ? 5 : 8,
        },
      },
    },
  };

  return (
    <Box sx={{height: {xs: 240, sm: 300, md: 340}, minWidth: 0}}>
      <Line data={data} options={options} />
    </Box>
  );
};

export default LineChart;
