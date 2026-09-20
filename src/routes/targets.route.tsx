import {useState} from 'react';
import {UserType} from '../store/user/user.types';
import {Container, Paper, Typography} from '@mui/material';
import TargetsTable from '../components/targets/targets-table.component';
import AddTargetForm from '../components/targets/add-target-form.component';
import UpdateTargetForm from '../components/targets/update-target-form.component';
import {useAppSelector} from '../utils/hooks/hooks.utils';
import {selectEnhancedTargets, selectTargets} from '../store/user/user.slice';
import PageHeader from '../components/generic/page-header.component';

const Targets: React.FC = () => {
  const [showAddTargetForm, setShowAddTargetForm] = useState(false);
  const [currentTarget, setCurrentTarget] = useState<UserType['targets'][0]>();
  const enhancedTargets = useAppSelector(selectEnhancedTargets);
  const targets = useAppSelector(selectTargets);

  return (
    <Container disableGutters maxWidth="xl">
      <PageHeader
        actionLabel="Add target"
        description="Plan an end balance and see how much is available each day."
        onAction={() => setShowAddTargetForm(true)}
        title="Targets"
      />

      {!targets.length ? (
        <Paper
          elevation={0}
          sx={{
            alignItems: 'center',
            border: 1,
            borderColor: 'divider',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            minHeight: 280,
            p: 3,
            textAlign: 'center',
          }}
        >
          <Typography component="h2" variant="h3">
            Add a target to get started
          </Typography>
          <Typography color="text.secondary" sx={{mt: 1}}>
            Your first target turns account balances into a daily plan.
          </Typography>
        </Paper>
      ) : (
        <Paper
          elevation={0}
          sx={{border: 1, borderColor: 'divider', overflow: 'hidden'}}
        >
          <TargetsTable setCurrentTarget={setCurrentTarget} />
        </Paper>
      )}

      {showAddTargetForm ? (
        <AddTargetForm
          setShowAddTargetForm={setShowAddTargetForm}
          enhancedTargets={enhancedTargets}
        />
      ) : null}
      {currentTarget ? (
        <UpdateTargetForm
          currentTarget={currentTarget}
          setCurrentTarget={setCurrentTarget}
        />
      ) : null}
    </Container>
  );
};

export default Targets;
