import {
  ChangeEvent,
  Dispatch,
  FormEvent,
  SetStateAction,
  useState,
  MouseEvent,
} from 'react';
import {actionUpdateUserData} from '../../store/user/user.action';
import {selectUserAuth, selectUserData} from '../../store/user/user.slice';

import {Target, UserType} from '../../store/user/user.types';
import {useAppDispatch, useAppSelector} from '../../utils/hooks/hooks.utils';
import {
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from '@mui/material';
import ResponsiveFormDialog from '../generic/responsive-form-dialog.component';
import {convertDateToString} from '../../utils/general/general.utils';

type ChildProps = {
  setCurrentTarget: Dispatch<SetStateAction<Target | undefined>>;
  currentTarget: Target;
};

const UpdateTargetForm: React.FC<ChildProps> = ({
  setCurrentTarget,
  currentTarget,
}) => {
  const userData = useAppSelector(selectUserData);
  const userAuth = useAppSelector(selectUserAuth);
  const dispatch = useAppDispatch();
  const [formFields, setFormFields] = useState(currentTarget);
  const [dateError, setDateError] = useState('');
  const {balanceEnd, currency, dateEnd} = formFields;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const {name, value} = event.target;

    if (name === 'dateEnd') setDateError('');
    setFormFields({...formFields, [name]: value});
  };
  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const {name, value} = event.target;

    setFormFields({...formFields, [name]: value});
  };

  const updateTarget = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!userAuth) return;
    if (
      userData.targets.some(
        target =>
          target._id !== formFields._id &&
          target.currency === currency &&
          target.dateEnd === dateEnd
      )
    ) {
      setDateError('A target already exists for this date');
      return;
    }
    const newUserData = JSON.parse(JSON.stringify(userData)) as UserType;
    const index = newUserData.targets.findIndex(target => {
      return target._id === formFields._id;
    });
    if (index === -1) return;
    newUserData.targets[index] = formFields;
    dispatch(actionUpdateUserData(userAuth, newUserData));
    setCurrentTarget(undefined);
  };

  const deleteTarget = async (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (!userAuth) return;
    const newUserData = JSON.parse(JSON.stringify(userData)) as UserType;
    newUserData.targets = newUserData.targets.filter(target => {
      return target._id !== formFields._id;
    });
    dispatch(actionUpdateUserData(userAuth, newUserData));
    setCurrentTarget(undefined);
  };

  return (
    <ResponsiveFormDialog
      actions={
        <>
          <Button color="error" onClick={deleteTarget} type="button">
            Delete target
          </Button>
          <Button onClick={() => setCurrentTarget(undefined)} type="button">
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Update target
          </Button>
        </>
      }
      onClose={() => setCurrentTarget(undefined)}
      onSubmit={updateTarget}
      title="Update target"
    >
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel id="currency">CCY</InputLabel>
            <Select
              labelId="currency"
              id="currency"
              value={currency}
              label="Currency"
              onChange={handleSelectChange}
              name="currency"
            >
              <MenuItem value={'USD'}>$</MenuItem>
              <MenuItem value={'GBP'}>£</MenuItem>
              <MenuItem value={'JPY'}>¥</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            autoComplete="balanceEnd"
            name="balanceEnd"
            required
            fullWidth
            id="balanceEnd"
            label="End Balance"
            onChange={handleChange}
            value={balanceEnd}
            type="number"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            autoComplete="dateEnd"
            name="dateEnd"
            required
            fullWidth
            id="dateEnd"
            label="End date"
            onChange={handleChange}
            value={dateEnd}
            type="date"
            error={Boolean(dateError)}
            helperText={dateError}
            inputProps={{min: convertDateToString(new Date())}}
            InputLabelProps={{shrink: true}}
          />
        </Grid>
      </Grid>
    </ResponsiveFormDialog>
  );
};

export default UpdateTargetForm;
