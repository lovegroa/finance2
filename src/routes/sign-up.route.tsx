import {
  Box,
  Button,
  CircularProgress,
  Divider,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {signInWithGoogleRedirect} from '../utils/firebase/firebase.utils';

import {ChangeEvent, FormEvent, useEffect, useState} from 'react';
import {Link as RouterLink} from 'react-router-dom';
import {actionCreateUser, actionGoogleSignIn} from '../store/user/user.action';
import {useAppDispatch, useAppSelector} from '../utils/hooks/hooks.utils';
import {selectSignUpLoading} from '../store/user/user.slice';
import AuthLayout from '../components/auth/auth-layout.component';

const defaultFormFields = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export default function SignUp() {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectSignUpLoading);
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    // for the google login redirect
    const getRedirectResultAsync = async () => {
      await dispatch(actionGoogleSignIn());
    };
    getRedirectResultAsync();
  }, [dispatch]);

  const [formFields, setFormFields] = useState(defaultFormFields);

  const {name, email, password, confirmPassword} = formFields;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const {name, value} = event.target;
    if (name === 'password' || name === 'confirmPassword') {
      setPasswordError('');
    }
    setFormFields({...formFields, [name]: value});
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    dispatch(actionCreateUser(email, password));
  };

  return (
    <AuthLayout
      subtitle="Create an account and start planning with confidence."
      title="Create your account"
    >
      <Box component="form" noValidate onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            autoComplete="name"
            autoFocus
            fullWidth
            id="name"
            label="Full name"
            name="name"
            onChange={handleChange}
            required
            value={name}
          />
          <TextField
            autoComplete="email"
            fullWidth
            id="email"
            label="Email address"
            name="email"
            onChange={handleChange}
            required
            type="email"
            value={email}
          />
          <TextField
            autoComplete="new-password"
            error={Boolean(passwordError)}
            fullWidth
            id="password"
            label="Password"
            name="password"
            onChange={handleChange}
            required
            type="password"
            value={password}
          />
          <TextField
            autoComplete="new-password"
            error={Boolean(passwordError)}
            fullWidth
            helperText={passwordError}
            id="confirm-password"
            label="Confirm password"
            name="confirmPassword"
            onChange={handleChange}
            required
            type="password"
            value={confirmPassword}
          />
          <Button
            disabled={isLoading}
            fullWidth
            startIcon={
              isLoading ? <CircularProgress color="inherit" size={18} /> : null
            }
            type="submit"
            variant="contained"
          >
            {isLoading ? 'Creating account…' : 'Create account'}
          </Button>
          <Divider>or</Divider>
          <Button
            disabled={isLoading}
            fullWidth
            onClick={signInWithGoogleRedirect}
            type="button"
            variant="outlined"
          >
            Continue with Google
          </Button>
          <Typography textAlign="center" variant="body2">
            Already have an account?{' '}
            <Link component={RouterLink} fontWeight={700} to="/sign-in">
              Sign in
            </Link>
          </Typography>
        </Stack>
      </Box>
    </AuthLayout>
  );
}
