/* eslint-disable node/no-unpublished-import */
import {configureStore} from '@reduxjs/toolkit';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import userReducer, {
  authSessionResolved,
  selectAuthInitialized,
  selectTargets,
  selectformatter,
  setUserDataSuccess,
  signInSuccess,
  signOutSuccess,
} from './user.slice';
import type {UserType} from './user.types';

const today = '2026-09-20';

const userData: UserType = {
  accounts: [],
  createdAt: today,
  currency: 'GBP',
  email: 'person@example.com',
  name: 'Person',
  targets: [
    {
      _id: 'today',
      balanceEnd: '0',
      currency: 'GBP',
      dateCreated: today,
      dateEnd: today,
    },
  ],
  transactions: [],
};

const createStore = () =>
  configureStore({
    reducer: {user: userReducer},
  });

describe('user state regressions', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 8, 20, 18));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('marks persisted authentication as initialized', () => {
    const store = createStore();

    expect(selectAuthInitialized(store.getState())).toBe(false);
    store.dispatch(authSessionResolved());
    expect(selectAuthInitialized(store.getState())).toBe(true);
  });

  it('keeps targets ending today visible', () => {
    const store = createStore();
    store.dispatch(setUserDataSuccess(userData));

    expect(selectTargets(store.getState())).toHaveLength(1);
  });

  it('uses currency-specific decimal precision', () => {
    const store = createStore();
    store.dispatch(setUserDataSuccess(userData));

    expect(selectformatter(store.getState()).format(7.99)).toBe('£7.99');
  });

  it('clears financial data on sign out', () => {
    const store = createStore();
    store.dispatch(setUserDataSuccess(userData));
    store.dispatch(signInSuccess(JSON.stringify({uid: 'user'})));
    store.dispatch(signOutSuccess());

    expect(store.getState().user.userData.accounts).toEqual([]);
    expect(store.getState().user.userData.targets).toEqual([]);
    expect(store.getState().user.userAuth).toBeUndefined();
  });
});
