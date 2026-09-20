// packages
import {useState, FormEvent, ChangeEvent, useEffect} from 'react';
import {Link as RouterLink} from 'react-router-dom';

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
import {actionGoogleSignIn, actionSignIn} from '../store/user/user.action';
import {useAppDispatch, useAppSelector} from '../utils/hooks/hooks.utils';
import {selectSignInLoading} from '../store/user/user.slice';
import AuthLayout from '../components/auth/auth-layout.component';

const defaultFormFields = {
  email: '',
  password: '',
};

export default function SignIn() {
  const [formFields, setFormFields] = useState(defaultFormFields);
  const {email, password} = formFields;
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectSignInLoading);

  useEffect(() => {
    // for the google login redirect
    const getRedirectResultAsync = async () => {
      await dispatch(actionGoogleSignIn());
    };
    getRedirectResultAsync();
  }, [dispatch]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const {name, value} = event.target;
    setFormFields({...formFields, [name]: value});
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(actionSignIn(email, password));
  };

  return (
    <AuthLayout
      subtitle="Sign in to see your cash plan and upcoming transactions."
      title="Welcome back"
    >
      <Box component="form" noValidate onSubmit={handleSubmit}>
        <Stack spacing={2}>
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
            autoComplete="current-password"
            fullWidth
            id="password"
            label="Password"
            name="password"
            onChange={handleChange}
            required
            type="password"
            value={password}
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
            {isLoading ? 'Signing in…' : 'Sign in'}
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
            Don&apos;t have an account?{' '}
            <Link component={RouterLink} fontWeight={700} to="/sign-up">
              Sign up
            </Link>
          </Typography>
        </Stack>
      </Box>
    </AuthLayout>
  );
}
