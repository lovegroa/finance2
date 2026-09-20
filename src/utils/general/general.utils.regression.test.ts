/* eslint-disable node/no-unpublished-import */
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import type {AccountTotals} from '../../store/user/user.slice';
import type {Account, Target, Transaction} from '../../store/user/user.types';
import {
  enhanceTargets,
  getInclusiveCalendarDays,
  isDateOnOrAfterToday,
} from './general.utils';

const today = '2026-09-20';

const account = (overrides: Partial<Account> = {}): Account => ({
  accountType: 'debit',
  balance: '0',
  balanceLimit: '0',
  color: '#000000',
  createdDate: today,
  currency: 'GBP',
  id: 'account',
  includeInCalculations: true,
  isPriority: false,
  name: 'Account',
  ...overrides,
});

const target = (overrides: Partial<Target> = {}): Target => ({
  _id: 'target',
  balanceEnd: '0',
  currency: 'GBP',
  dateCreated: today,
  dateEnd: today,
  ...overrides,
});

const transaction = (overrides: Partial<Transaction> = {}): Transaction => ({
  accountId: 'account',
  amount: '0',
  createdDate: today,
  endDate: today,
  frequency: 'once',
  id: 'transaction',
  name: 'Transaction',
  noEndDate: false,
  paidDates: [],
  startDate: today,
  transactionType: 'debit',
  ...overrides,
});

const accountTotals = (total: number): AccountTotals => ({
  credit: {
    onlyCalculated: 0,
    onlyCalculatedLimit: 0,
    total: 0,
    totalLimit: 0,
  },
  debit: {
    onlyCalculated: total,
    onlyCalculatedLimit: 0,
    total,
    totalLimit: 0,
  },
  total: {
    onlyCalculated: total,
    onlyCalculatedLimit: 0,
    total,
    totalLimit: 0,
  },
});

describe('target calculation regressions', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 8, 20, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps a target active throughout its local end date', () => {
    expect(isDateOnOrAfterToday(today, new Date(2026, 8, 20, 23, 59))).toBe(
      true
    );
    expect(
      isDateOnOrAfterToday('2026-09-19', new Date(2026, 8, 20, 0, 1))
    ).toBe(false);
    expect(isDateOnOrAfterToday('', new Date(2026, 8, 20))).toBe(false);
  });

  it('counts inclusive calendar days without elapsed-hour arithmetic', () => {
    expect(
      getInclusiveCalendarDays(new Date(2026, 9, 24), new Date(2026, 9, 26))
    ).toBe(3);
  });

  it('excludes transactions from accounts outside the plan', () => {
    const includedAccount = account({balance: '1000', id: 'included'});
    const excludedAccount = account({
      balance: '5000',
      id: 'excluded',
      includeInCalculations: false,
    });
    const excludedDebit = transaction({
      accountId: excludedAccount.id,
      amount: '100',
    });

    const [result] = enhanceTargets(
      [target()],
      [includedAccount, excludedAccount],
      accountTotals(1000),
      [excludedDebit]
    );

    expect(result.total.totalDebit).toBe(0);
    expect(result.total.cashPerDay).toBe(1000);
  });

  it('allocates daily spending to only one priority account', () => {
    const accounts = [
      account({balance: '600', id: 'first', isPriority: true}),
      account({balance: '400', id: 'second', isPriority: true}),
    ];

    const [result] = enhanceTargets(
      [target()],
      accounts,
      accountTotals(1000),
      []
    );

    expect(result.accounts.map(item => item.cashPerDay)).toEqual([1000, 0]);
    expect(
      result.accounts.reduce((total, item) => total + item.balanceDisposable, 0)
    ).toBe(result.total.balanceDisposable);
  });

  it('increases a credit account debt for debit transactions', () => {
    const creditAccount = account({
      accountType: 'credit',
      balance: '620',
      id: 'credit-card',
    });
    const purchase = transaction({
      accountId: creditAccount.id,
      amount: '95',
    });

    const [result] = enhanceTargets(
      [target({balanceEnd: '-715'})],
      [creditAccount],
      accountTotals(-620),
      [purchase]
    );

    expect(result.total.cashPerDay).toBe(0);
    expect(result.accounts[0].balanceEnd).toBe(715);
    expect(result.accounts[0].dataset).toEqual([715]);
  });

  it('does not produce infinite cash per day for duplicate target dates', () => {
    const results = enhanceTargets(
      [target({balanceEnd: '100'}), target({_id: 'duplicate'})],
      [account({balance: '100'})],
      accountTotals(100),
      []
    );

    expect(results[1].total.days).toBe(0);
    expect(results[1].total.cashPerDay).toBe(0);
    expect(Number.isFinite(results[1].total.cashPerDay)).toBe(true);
  });
});
