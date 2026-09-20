import {
  Box,
  FormControl,
  Select,
  MenuItem,
  Chip,
  SelectChangeEvent,
  InputLabel,
  Stack,
  Typography,
} from '@mui/material';
import {FC} from 'react';
import {selectEnhancedTargets} from '../../store/user/user.slice';
import {useAppSelector} from '../../utils/hooks/hooks.utils';

type ChildProps = {
  currentTargetId: string;
  setCurrentTargetId: React.Dispatch<React.SetStateAction<string | undefined>>;
};

export const TargetSelect: FC<ChildProps> = ({
  currentTargetId,
  setCurrentTargetId,
}) => {
  const targets = useAppSelector(selectEnhancedTargets);

  const updateTarget = (event: SelectChangeEvent<string>) => {
    setCurrentTargetId(event.target.value);
  };

  const currentTargetIndex = targets.findIndex(
    ({_id}) => _id === currentTargetId
  );
  const status =
    currentTargetIndex === 0
      ? {color: 'primary' as const, label: 'Active'}
      : {color: 'secondary' as const, label: 'Not started'};

  return (
    <Box
      sx={{
        alignItems: {xs: 'stretch', sm: 'center'},
        display: 'flex',
        flexDirection: {xs: 'column', sm: 'row'},
        gap: 2,
        justifyContent: 'space-between',
        mb: 2,
      }}
    >
      <Stack alignItems="flex-start" spacing={0.5}>
        <Typography color="text.secondary" variant="body2">
          Plan status
        </Typography>
        <Chip color={status.color} label={status.label} size="small" />
      </Stack>
      <FormControl
        size="small"
        sx={{minWidth: {sm: 260}, width: {xs: '100%', sm: 'auto'}}}
      >
        <InputLabel id="target-period-label">Planning period</InputLabel>
        <Select
          label="Planning period"
          labelId="target-period-label"
          value={currentTargetId}
          onChange={updateTarget}
        >
          {targets.map(target => {
            return (
              <MenuItem key={target._id} value={target._id}>
                {target.total.dateBegin.toLocaleDateString()} -{' '}
                {target.total.dateEnd.toLocaleDateString()}
              </MenuItem>
            );
          })}
        </Select>
      </FormControl>
    </Box>
  );
};
