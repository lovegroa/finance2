import SignUp from './routes/sign-up.route';
import {ThemeProvider} from '@mui/material/styles';
import {Route, Routes} from 'react-router-dom';
import Homepage from './routes/homepage.route';
import SignIn from './routes/sign-in.route';
import {defaultTheme} from './utils/themes/default.theme';
import Accounts from './routes/accounts.route';
import {useAppDispatch, useAppSelector} from './utils/hooks/hooks.utils';
import {selectAuthInitialized, selectLoggedIn} from './store/user/user.slice';
import Transactions from './routes/transactions.route';
import Targets from './routes/targets.route';
import Navigation from './components/navigation/navigation.component';
import {Box, CircularProgress, CssBaseline} from '@mui/material';
import {useEffect} from 'react';
import {onAuthStateChanged} from 'firebase/auth';
import {auth} from './utils/firebase/firebase.utils';
import {actionRestoreUserSession} from './store/user/user.action';

function App() {
  const dispatch = useAppDispatch();
  const authInitialized = useAppSelector(selectAuthInitialized);
  const userIsLoggedIn = useAppSelector(selectLoggedIn);

  useEffect(() => {
    if (authInitialized) return;

    let sessionResolved = false;
    const unsubscribe = onAuthStateChanged(auth, user => {
      if (sessionResolved) return;
      sessionResolved = true;
      dispatch(actionRestoreUserSession(user));
    });

    return unsubscribe;
  }, [authInitialized, dispatch]);

  return (
    <ThemeProvider theme={defaultTheme}>
      <CssBaseline />
      <Box
        sx={{
          bgcolor: 'background.default',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100dvh',
          minWidth: 0,
        }}
      >
        {!authInitialized ? (
          <Box
            aria-label="Restoring session"
            component="main"
            sx={{
              alignItems: 'center',
              display: 'flex',
              flex: 1,
              justifyContent: 'center',
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            {userIsLoggedIn ? <Navigation /> : null}
            <Box
              component="main"
              sx={{
                flex: 1,
                minHeight: 0,
                minWidth: 0,
                width: '100%',
                px: userIsLoggedIn ? {xs: 2, sm: 3, md: 4} : 0,
                pt: userIsLoggedIn ? {xs: 2, md: 3} : 0,
                pb: userIsLoggedIn
                  ? {
                      xs: 'calc(88px + env(safe-area-inset-bottom))',
                      md: 4,
                    }
                  : 0,
              }}
            >
              <Routes>
                {userIsLoggedIn ? (
                  <>
                    <Route path="/accounts" element={<Accounts />} />
                    <Route path="/transactions" element={<Transactions />} />
                    <Route path="/targets" element={<Targets />} />
                    <Route path="/" element={<Homepage />} />
                    <Route path="*" element={<Homepage />} />
                  </>
                ) : (
                  <>
                    <Route path="/sign-up" element={<SignUp />} />
                    <Route path="/sign-in" element={<SignIn />} />
                    <Route path="*" element={<SignIn />} />
                  </>
                )}
              </Routes>
            </Box>
          </>
        )}
      </Box>
    </ThemeProvider>
  );
}

export default App;
