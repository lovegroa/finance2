import Navigation from '../components/navigation/navigation.component';
import {Box, Paper} from '@mui/material';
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
  const [currentTargetId, setCurrentTargetId] = useState(targets[0]?._id);
  console.log('targets', targets);
  const navigate = useNavigate();
  const isLoading = useAppSelector(selectIsUserDataLoading);

  useEffect(() => {
    if (!targets.length && !isLoading) {
      navigate('/targets');
    }
  }, [targets]);

  if (!targets.length) return <></>;

  const currentTarget = targets.filter(
    target => target._id === currentTargetId
  )[0];

  const validTarget = !!targets.filter(target => target._id === currentTargetId)
    .length;

  if (!validTarget) {
    setCurrentTargetId(targets[0]._id);
    return (
      <div className="container">
        <Navigation></Navigation>
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            py: 8,
          }}
        >
          <p>Target not found</p>
        </Box>
      </div>
    );
  }

  if (!currentTargetId) return <></>;

  return (
    <Box
      sx={{
        display: 'flex',
        padding: '1rem',
        flexDirection: {xs: 'column-reverse', md: 'row'},
        gap: '1rem',
        justifyContent: 'space-between',
        minHeight: 'calc(100vh - 60px - 2rem)',
        width: '100%',
      }}
    >
      <Paper
        sx={{
          width: {xs: '100%', md: '45%'},
          padding: '20px',
        }}
      >
        <TransactionsTable targetId={currentTargetId} />
      </Paper>
      <Paper sx={{width: {xs: '100%', md: '55%'}, padding: '20px'}}>
        <TargetSelect
          currentTargetId={currentTargetId}
          setCurrentTargetId={setCurrentTargetId}
        />
        <InfoChart currentTarget={currentTarget} />
      </Paper>
    </Box>
  );
};

export default Homepage;
