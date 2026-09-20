import {
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import {useAppSelector} from '../utils/hooks/hooks.utils';
import {
  selectEnhancedTargets,
  selectIsUserDataLoading,
} from '../store/user/user.slice';
import TransactionsTable from '../components/homepage/transactions-table.component';
import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import InfoChart from '../components/homepage/info-chart.component';
import {TargetSelect} from '../components/homepage/target-select.component';

const Homepage: React.FC = () => {
  const targets = useAppSelector(selectEnhancedTargets);
  const [currentTargetId, setCurrentTargetId] = useState<string | undefined>(
    targets[0]?._id
  );
  const navigate = useNavigate();
  const isLoading = useAppSelector(selectIsUserDataLoading);

  useEffect(() => {
    if (!targets.length && !isLoading) {
      navigate('/targets');
      return;
    }

    if (
      targets.length &&
      !targets.some(target => target._id === currentTargetId)
    ) {
      setCurrentTargetId(targets[0]._id);
    }
  }, [currentTargetId, isLoading, navigate, targets]);

  if (isLoading) {
    return (
      <Box
        aria-label="Loading dashboard"
        sx={{
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'center',
          minHeight: '60dvh',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!targets.length) {
    return (
      <Stack
        alignItems="center"
        justifyContent="center"
        spacing={2}
        sx={{minHeight: '60dvh', textAlign: 'center'}}
      >
        <Typography component="h1" variant="h2">
          Create your first target
        </Typography>
        <Typography color="text.secondary">
          Add a target to start planning your available cash.
        </Typography>
        <Button onClick={() => navigate('/targets')} variant="contained">
          Go to targets
        </Button>
      </Stack>
    );
  }

  const currentTarget = targets.find(target => target._id === currentTargetId);

  if (!currentTargetId || !currentTarget) {
    return null;
  }

  return (
    <Container disableGutters maxWidth="xl">
      <Stack spacing={0.5} sx={{mb: {xs: 2, md: 3}}}>
        <Typography component="h1" variant="h1">
          Overview
        </Typography>
        <Typography color="text.secondary">
          See how your current plan is tracking.
        </Typography>
      </Stack>

      <Box
        sx={{
          alignItems: 'stretch',
          display: 'grid',
          gap: {xs: 2, md: 3},
          gridTemplateColumns: {xs: 'minmax(0, 1fr)', md: '1.2fr 0.8fr'},
        }}
      >
        <Paper
          elevation={0}
          sx={{
            border: 1,
            borderColor: 'divider',
            minWidth: 0,
            p: {xs: 2, sm: 2.5, md: 3},
          }}
        >
          <TargetSelect
            currentTargetId={currentTargetId}
            setCurrentTargetId={setCurrentTargetId}
          />
          <InfoChart currentTarget={currentTarget} />
        </Paper>

        <Paper
          elevation={0}
          sx={{
            border: 1,
            borderColor: 'divider',
            minHeight: {md: 520},
            minWidth: 0,
            overflow: 'hidden',
            p: {xs: 2, sm: 2.5, md: 3},
          }}
        >
          <Typography component="h2" sx={{mb: 2}} variant="h3">
            Upcoming transactions
          </Typography>
          <TransactionsTable targetId={currentTargetId} />
        </Paper>
      </Box>
    </Container>
  );
};

export default Homepage;
