/* eslint-disable node/no-unpublished-import */
import {configureStore} from '@reduxjs/toolkit';
import type {User} from 'firebase/auth';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import {getUserInfo} from '../../utils/firebase/firebase.utils';
import {actionRestoreUserSession} from './user.action';
import userReducer from './user.slice';
import type {UserType} from './user.types';

vi.mock('../../utils/firebase/firebase.utils', () => ({
  auth: {},
  createAuthUserWithEmailAndPassword: vi.fn(),
  CreateUserDocumentFromAuth: vi.fn(),
  getUserInfo: vi.fn(),
  signInAuthUserWithEmailAndPassword: vi.fn(),
  signOutUser: vi.fn(),
  updateUserInfo: vi.fn(),
}));

const userData: UserType = {
  accounts: [],
  createdAt: '2026-09-20',
  currency: 'GBP',
  email: 'person@example.com',
  name: 'Person',
  targets: [],
  transactions: [],
};

const createStore = () =>
  configureStore({
    reducer: {user: userReducer},
  });

describe('session restoration', () => {
  beforeEach(() => {
    vi.mocked(getUserInfo).mockReset();
  });

  it('loads the persisted Firebase user before logging in', async () => {
    vi.mocked(getUserInfo).mockResolvedValue(userData);
    const store = createStore();

    await store.dispatch(
      actionRestoreUserSession({uid: 'persisted-user'} as User)
    );

    expect(store.getState().user.authInitialized).toBe(true);
    expect(store.getState().user.userData).toEqual(userData);
    expect(store.getState().user.userAuth).toContain('persisted-user');
  });

  it('finishes initialization when there is no persisted user', async () => {
    const store = createStore();

    await store.dispatch(actionRestoreUserSession(null));

    expect(store.getState().user.authInitialized).toBe(true);
    expect(store.getState().user.userAuth).toBeUndefined();
    expect(getUserInfo).not.toHaveBeenCalled();
  });
});
