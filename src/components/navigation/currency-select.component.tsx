import {FormControl, MenuItem, Select, SelectChangeEvent} from '@mui/material';
import {useAppDispatch, useAppSelector} from '../../utils/hooks/hooks.utils';
import {
  selectCurrency,
  selectUserAuth,
  selectUserData,
} from '../../store/user/user.slice';
import {Currency, UserType} from '../../store/user/user.types';
import {actionUpdateUserData} from '../../store/user/user.action';

type CurrencySelectProps = {
  inverted?: boolean;
  fullWidth?: boolean;
};

export default function CurrencySelect({
  inverted = true,
  fullWidth = false,
}: CurrencySelectProps) {
  const userData = useAppSelector(selectUserData);
  const userAuth = useAppSelector(selectUserAuth);
  let currency = useAppSelector(selectCurrency);
  const dispatch = useAppDispatch();

  if (!currency) currency = 'GBP';

  const updateCurrency = async (event: SelectChangeEvent<string>) => {
    if (!userAuth) return;
    const newUserData = JSON.parse(JSON.stringify(userData)) as UserType;
    newUserData.currency = event.target.value as Currency;
    dispatch(actionUpdateUserData(userAuth, newUserData));
  };

  return (
    <FormControl fullWidth={fullWidth} size="small">
      <Select
        value={currency}
        onChange={updateCurrency}
        inputProps={{'aria-label': 'Display currency'}}
        sx={
          inverted
            ? {
                color: 'common.white',
                '& fieldset': {
                  borderColor: 'transparent',
                },
                '&:hover fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                },
                '& svg': {
                  color: 'common.white',
                },
              }
            : undefined
        }
      >
        <MenuItem value="GBP">GBP</MenuItem>
        <MenuItem value="USD">USD</MenuItem>
        <MenuItem value="JPY">JPY</MenuItem>
      </Select>
    </FormControl>
  );
}
