import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateReducingEmi,
  formatInr,
  formatLakhsCompact,
  generateAmortizationSchedule,
  validateApplicationForm,
} from './emi';

test('calculateReducingEmi computes accurate 1% monthly reducing-balance EMI', () => {
  // ₹5,00,000 for 24 months at 1% monthly -> 500000 * 0.01 * (1.01^24) / (1.01^24 - 1) = 23,537
  const result = calculateReducingEmi(500000, 24, 1);
  assert.equal(result.principal, 500000);
  assert.equal(result.tenureMonths, 24);
  assert.equal(result.monthlyEmi, 23537);
  assert.ok(result.totalPayable > 500000);
  assert.equal(result.totalInterest, result.totalPayable - result.principal);
  assert.equal(result.principalRatio + result.interestRatio, 100);
});

test('calculateReducingEmi clamps out-of-range inputs safely', () => {
  const low = calculateReducingEmi(1000, 2, 1);
  assert.equal(low.principal, 50000);
  assert.equal(low.tenureMonths, 6);

  const high = calculateReducingEmi(9900000, 120, 1);
  assert.equal(high.principal, 4000000);
  assert.equal(high.tenureMonths, 60);
});

test('generateAmortizationSchedule reduces remaining balance to zero on final month', () => {
  const schedule = generateAmortizationSchedule(200000, 12, 1);
  assert.equal(schedule.length, 12);
  assert.equal(schedule[0].month, 1);
  assert.equal(schedule[schedule.length - 1].remainingBalance, 0);
  const sumPrincipal = schedule.reduce((acc, row) => acc + row.principalPaid, 0);
  assert.equal(sumPrincipal, 200000);
});

test('formatInr and formatLakhsCompact format Indian currency cleanly', () => {
  assert.equal(formatInr(4000000), '₹40,00,000');
  assert.equal(formatLakhsCompact(4000000), '₹40 Lakhs');
  assert.equal(formatLakhsCompact(100000), '₹1 Lakh');
  assert.equal(formatLakhsCompact(78500), '₹78,500');
});

test('validateApplicationForm enforces required fields and accepts valid data', () => {
  const invalid = validateApplicationForm({
    fullName: 'A',
    phone: '12345',
    monthlyIncome: '5000',
    purpose: '',
    amount: 500000,
    tenureMonths: 24,
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.phone);
  assert.ok(invalid.monthlyIncome);
  assert.ok(invalid.purpose);

  const valid = validateApplicationForm({
    fullName: 'Priya Nair',
    phone: '9876543210',
    monthlyIncome: '65000',
    purpose: 'Debt Consolidation',
    amount: 500000,
    tenureMonths: 24,
  });
  assert.deepEqual(valid, {});
});
