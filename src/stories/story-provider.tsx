import {CssBaseline, ThemeProvider} from '@mui/material';
import {configureStore} from '@reduxjs/toolkit';
import {ReactNode, useMemo} from 'react';
import {Provider} from 'react-redux';
import {MemoryRouter} from 'react-router-dom';
import userReducer, {
  authSessionResolved,
  setUserDataSuccess,
  signInSuccess,
} from '../store/user/user.slice';
import {defaultTheme} from '../utils/themes/default.theme';
import {storyUser} from './fixtures/user.fixture';

type StoryProviderProps = {
  authenticated?: boolean;
  children: ReactNode;
  initialEntries?: string[];
};

const StoryProvider: React.FC<StoryProviderProps> = ({
  authenticated = true,
  children,
  initialEntries = ['/'],
}) => {
  const storyStore = useMemo(() => {
    const store = configureStore({
      reducer: {user: userReducer},
    });

    store.dispatch(setUserDataSuccess(storyUser));
    store.dispatch(authSessionResolved());
    if (authenticated) {
      store.dispatch(signInSuccess(JSON.stringify({uid: 'storybook-user'})));
    }

    return store;
  }, [authenticated]);

  return (
    <Provider store={storyStore}>
      <ThemeProvider theme={defaultTheme}>
        <CssBaseline />
        <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
      </ThemeProvider>
    </Provider>
  );
};

export default StoryProvider;
