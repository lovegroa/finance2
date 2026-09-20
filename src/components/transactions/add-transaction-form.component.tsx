import {ChangeEvent, FormEvent, useState} from 'react';
import {actionUpdateUserData} from '../../store/user/user.action';
import {
  selectAccounts,
  selectUserAuth,
  selectUserData,
} from '../../store/user/user.slice';

import {UserType} from '../../store/user/user.types';
import {useAppDispatch, useAppSelector} from '../../utils/hooks/hooks.utils';
import {v4} from 'uuid';
import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from '@mui/material';
import {convertDateToString} from '../../utils/general/general.utils';
import ResponsiveFormDialog from '../generic/responsive-form-dialog.component';

type ChildProps = {
  setShowAddTransactionForm: React.Dispatch<React.SetStateAction<boolean>>;
};

const AddTransactionForm: React.FC<ChildProps> = ({
  setShowAddTransactionForm: setShowAddTransactionForm,
}) => {
  const userData = useAppSelector(selectUserData);
  const userAuth = useAppSelector(selectUserAuth);
  const accounts = useAppSelector(selectAccounts);
  let primaryAccount = accounts.filter(account => account.isPriority)[0];

  if (!primaryAccount) primaryAccount = accounts[0];

  const dispatch = useAppDispatch();

  const defaultFormFields: UserType['transactions'][0] = {
    createdDate: new Date().toString(),
    id: v4(),
    name: '',
    startDate: convertDateToString(new Date()),
    endDate: convertDateToString(new Date()),
    amount: '0',
    transactionType: 'debit',
    frequency: 'monthly',
    accountId: primaryAccount?.id ?? '',
    paidDates: [],
    noEndDate: false,
  };

  const [formFields, setFormFields] = useState(defaultFormFields);
  const {
    startDate,
    endDate,
    amount,
    transactionType,
    frequency,
    name,
    accountId,
    noEndDate,
  } = formFields;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const {name, value} = event.target;

    if (name === 'noEndDate') {
      setFormFields({
        ...formFields,
        [name]: !formFields[name],
      });
    } else {
      if (frequency === 'once') {
        setFormFields({
          ...formFields,
          [name]: value,
          endDate: name === 'startDate' ? value : startDate,
          noEndDate: false,
        });
      } else {
        const {name, value} = event.target;
        setFormFields({...formFields, [name]: value});
      }
    }
  };

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const {name, value} = event.target;
    if (name === 'frequency' && value === 'once') {
      setFormFields({
        ...formFields,
        [name]: value,
        endDate: startDate,
        noEndDate: false,
      });
    } else {
      setFormFields({...formFields, [name]: value});
    }
  };

  const resetFormFields = () => {
    setFormFields(defaultFormFields);
  };

  const addTransaction = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!userAuth) return;
    const newUserData = JSON.parse(JSON.stringify(userData)) as UserType;
    const transaction = {...formFields, id: v4()};
    if (transaction.noEndDate) delete transaction.endDate;
    if (transaction.frequency === 'once') {
      transaction.endDate = transaction.startDate;
      transaction.noEndDate = false;
    }
    newUserData.transactions.push(transaction);
    dispatch(actionUpdateUserData(userAuth, newUserData));
    setShowAddTransactionForm(false);
    resetFormFields();
  };

  return (
    <ResponsiveFormDialog
      actions={
        <>
          <Button
            onClick={() => setShowAddTransactionForm(false)}
            type="button"
          >
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Add transaction
          </Button>
        </>
      }
      onClose={() => setShowAddTransactionForm(false)}
      onSubmit={addTransaction}
      title="Add transaction"
    >
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            autoComplete="transaction name"
            name="name"
            required
            fullWidth
            id="name"
            label="Transaction name"
            onChange={handleChange}
            value={name}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            autoComplete="amount"
            name="amount"
            required
            fullWidth
            id="amount"
            label="Amount"
            onChange={handleChange}
            value={amount}
            type="number"
            inputProps={{min: 0, step: 'any'}}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth required>
            <InputLabel id="transaction-type-label">
              Transaction type
            </InputLabel>
            <Select
              labelId="transaction-type-label"
              id="transactionType"
              value={transactionType}
              label="Transaction type"
              onChange={handleSelectChange}
              name="transactionType"
              required
            >
              <MenuItem value={'debit'}>Debit</MenuItem>
              <MenuItem value={'credit'}>Credit</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel id="frequency">Frequency</InputLabel>
            <Select
              labelId="frequency"
              id="frequency"
              value={frequency}
              label="Frequency"
              onChange={handleSelectChange}
              name="frequency"
              required
            >
              <MenuItem value={'daily'}>Daily</MenuItem>
              <MenuItem value={'weekly'}>Weekly</MenuItem>
              <MenuItem value={'monthly'}>Monthly</MenuItem>
              <MenuItem value={'yearly'}>Yearly</MenuItem>
              <MenuItem value={'once'}>Once</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel id="accountId">Account</InputLabel>
            <Select
              labelId="accountId"
              id="accountId"
              value={accountId}
              label="Account"
              onChange={handleSelectChange}
              name="accountId"
              required
            >
              {accounts.map(account => (
                <MenuItem key={account.id} value={account.id}>
                  {account.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            autoComplete="start date"
            name="startDate"
            required
            fullWidth
            id="startDate"
            label={frequency === 'once' ? 'Date' : 'Start date'}
            onChange={handleChange}
            value={startDate}
            type="date"
            InputLabelProps={{shrink: true}}
          />
        </Grid>
        {frequency !== 'once' ? (
          <>
            {!noEndDate ? (
              <Grid item xs={12} sm={6}>
                <TextField
                  autoComplete="end date"
                  name="endDate"
                  required
                  fullWidth
                  id="endDate"
                  label="End date"
                  onChange={handleChange}
                  value={endDate}
                  type="date"
                  inputProps={{min: startDate}}
                  InputLabelProps={{shrink: true}}
                />
              </Grid>
            ) : null}

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    onChange={handleChange}
                    checked={noEndDate}
                    name="noEndDate"
                  />
                }
                label="No end date"
              />
            </Grid>
          </>
        ) : null}
      </Grid>
    </ResponsiveFormDialog>
  );
};

export default AddTransactionForm;
