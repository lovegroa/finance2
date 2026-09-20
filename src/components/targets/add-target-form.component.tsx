import {ChangeEvent, FormEvent, useState} from 'react';
import {actionUpdateUserData} from '../../store/user/user.action';
import {
  selectCurrency,
  selectUserAuth,
  selectUserData,
} from '../../store/user/user.slice';

import {Target, UserType} from '../../store/user/user.types';
import {useAppDispatch, useAppSelector} from '../../utils/hooks/hooks.utils';
import {v4} from 'uuid';
import {Button, Grid, TextField} from '@mui/material';
import {
  EnhancedTargets,
  convertDateToString,
  getInclusiveCalendarDays,
} from '../../utils/general/general.utils';
import {parseISO} from 'date-fns';
import ResponsiveFormDialog from '../generic/responsive-form-dialog.component';

type ChildProps = {
  setShowAddTargetForm: React.Dispatch<React.SetStateAction<boolean>>;
  enhancedTargets: EnhancedTargets[];
};

//if end date is defined, find the date in the enhanced Targets

const AddTargetForm: React.FC<ChildProps> = ({
  setShowAddTargetForm,
  enhancedTargets,
}) => {
  const userData = useAppSelector(selectUserData);
  const userAuth = useAppSelector(selectUserAuth);
  const globalCurrency = useAppSelector(selectCurrency);
  const dispatch = useAppDispatch();

  const defaultFormFields: Target = {
    _id: v4(),
    balanceEnd: '0',
    currency: globalCurrency,
    dateCreated: new Date().toString(),
    dateEnd: convertDateToString(new Date()),
  };
  const [formFields, setFormFields] = useState(defaultFormFields);
  const [balanceEdited, setBalanceEdited] = useState(false);
  const [dateError, setDateError] = useState('');
  const {balanceEnd, dateEnd} = formFields;

  const findBalance = (dateEnd: string | undefined) => {
    if (!dateEnd) return '0';
    const target = enhancedTargets.find(target => {
      return (
        convertDateToString(target.total.dateBegin) <= dateEnd &&
        convertDateToString(target.total.dateEnd) >= dateEnd
      );
    });

    //this should return the right target if it exists

    if (!target) return '0';

    const {dateBegin, dataset} = target.total;

    const days = getInclusiveCalendarDays(dateBegin, parseISO(dateEnd));
    const balance = dataset[days - 1];
    return Number.isFinite(balance) ? Math.round(balance).toString() : '0';
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const {name, value} = event.target;
    if (name === 'dateEnd') {
      setDateError('');
      setFormFields({
        ...formFields,
        [name]: value,
        balanceEnd: balanceEdited ? formFields.balanceEnd : findBalance(value),
      });
    } else {
      if (name === 'balanceEnd') setBalanceEdited(true);
      setFormFields({...formFields, [name]: value});
    }
  };

  const resetFormFields = () => {
    setFormFields(defaultFormFields);
    setBalanceEdited(false);
    setDateError('');
  };

  const addTarget = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!userAuth) return;
    if (
      userData.targets.some(
        target =>
          target.currency === globalCurrency && target.dateEnd === dateEnd
      )
    ) {
      setDateError('A target already exists for this date');
      return;
    }
    const newUserData = JSON.parse(JSON.stringify(userData)) as UserType;
    newUserData.targets.push({...formFields, _id: v4()});
    dispatch(actionUpdateUserData(userAuth, newUserData));
    setShowAddTargetForm(false);
    resetFormFields();
  };

  return (
    <ResponsiveFormDialog
      actions={
        <>
          <Button onClick={() => setShowAddTargetForm(false)} type="button">
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Add target
          </Button>
        </>
      }
      onClose={() => setShowAddTargetForm(false)}
      onSubmit={addTarget}
      title="Add target"
    >
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            autoComplete="balanceEnd"
            name="balanceEnd"
            required
            fullWidth
            id="balanceEnd"
            label="End balance"
            onChange={handleChange}
            value={balanceEnd}
            type="number"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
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

export default AddTargetForm;
