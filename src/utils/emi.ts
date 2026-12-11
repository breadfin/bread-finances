export const APK_DOWNLOAD_URL =
  'https://github.com/breadfin/bread-finances/releases/download/V1.0/Bread.finance.apk';

export const MIN_LOAN_AMOUNT = 50000;
export const MAX_LOAN_AMOUNT = 4000000;
export const DEFAULT_LOAN_AMOUNT = 500000;

export const MIN_TENURE_MONTHS = 6;
export const MAX_TENURE_MONTHS = 60;
export const DEFAULT_TENURE_MONTHS = 24;

// 11.9% p.a. reducing balance = ~0.99167% monthly; displayed as 1% monthly / 11.9% p.a.
export const ANNUAL_RATE_PERCENT = 11.9;
export const MONTHLY_RATE_PERCENT = 1;

export interface EmiBreakdown {
  principal: number;
  tenureMonths: number;
  monthlyRatePercent: number;
  annualRatePercent: number;
  monthlyEmi: number;
  totalPayable: number;
  totalInterest: number;
  principalRatio: number;
  interestRatio: number;
}

export interface AmortizationRow {
  month: number;
  emi: number;
  principalPaid: number;
  interestPaid: number;
  remainingBalance: number;
}

export interface LoanApplicationInput {
  fullName: string;
  phone: string;
  monthlyIncome: string;
  purpose: string;
  amount: number;
  tenureMonths: number;
}

export interface LoanApplicationErrors {
  fullName?: string;
  phone?: string;
  monthlyIncome?: string;
  purpose?: string;
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}

/**
 * Calculates reducing-balance EMI using the standard amortization formula:
 * EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 */
export function calculateReducingEmi(
  principalInput: number,
  tenureInput: number,
  monthlyRatePercent: number = MONTHLY_RATE_PERCENT
): EmiBreakdown {
  const principal = Math.round(clamp(principalInput, MIN_LOAN_AMOUNT, MAX_LOAN_AMOUNT));
  const tenureMonths = Math.round(clamp(tenureInput, MIN_TENURE_MONTHS, MAX_TENURE_MONTHS));
  const r = Math.max(0, monthlyRatePercent) / 100;

  let exactEmi: number;
  if (r === 0) {
    exactEmi = principal / tenureMonths;
  } else {
    const factor = Math.pow(1 + r, tenureMonths);
    exactEmi = (principal * r * factor) / (factor - 1);
  }

  const monthlyEmi = Math.round(exactEmi);
  const totalPayable = Math.round(exactEmi * tenureMonths);
  const totalInterest = Math.max(0, totalPayable - principal);
  const principalRatio = totalPayable > 0 ? Math.round((principal / totalPayable) * 100) : 100;
  const interestRatio = 100 - principalRatio;

  return {
    principal,
    tenureMonths,
    monthlyRatePercent,
    annualRatePercent: ANNUAL_RATE_PERCENT,
    monthlyEmi,
    totalPayable,
    totalInterest,
    principalRatio,
    interestRatio,
  };
}

export function generateAmortizationSchedule(
  principalInput: number,
  tenureInput: number,
  monthlyRatePercent: number = MONTHLY_RATE_PERCENT
): AmortizationRow[] {
  const principal = Math.round(clamp(principalInput, MIN_LOAN_AMOUNT, MAX_LOAN_AMOUNT));
  const tenureMonths = Math.round(clamp(tenureInput, MIN_TENURE_MONTHS, MAX_TENURE_MONTHS));
  const r = Math.max(0, monthlyRatePercent) / 100;

  let exactEmi: number;
  if (r === 0) {
    exactEmi = principal / tenureMonths;
  } else {
    const factor = Math.pow(1 + r, tenureMonths);
    exactEmi = (principal * r * factor) / (factor - 1);
  }

  const rows: AmortizationRow[] = [];
  let balance = principal;

  for (let month = 1; month <= tenureMonths; month++) {
    const interestPaid = Math.round(balance * r);
    const isLast = month === tenureMonths;
    const principalPaid = isLast ? balance : Math.min(balance, Math.round(exactEmi) - interestPaid);
    const emi = isLast ? principalPaid + interestPaid : Math.round(exactEmi);
    balance = Math.max(0, balance - principalPaid);

    rows.push({
      month,
      emi,
      principalPaid,
      interestPaid,
      remainingBalance: balance,
    });
  }

  return rows;
}

export function formatInr(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatLakhsCompact(amount: number): string {
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    const formatted = Number.isInteger(lakhs) ? lakhs.toString() : lakhs.toFixed(1);
    return `₹${formatted} Lakh${lakhs === 1 ? '' : 's'}`;
  }
  return formatInr(amount);
}

export function validateApplicationForm(input: LoanApplicationInput): LoanApplicationErrors {
  const errors: LoanApplicationErrors = {};
  const trimmedName = input.fullName.trim();
  const digitsOnlyPhone = input.phone.replace(/\D/g, '');
  const normalizedPhone =
    digitsOnlyPhone.length === 12 && digitsOnlyPhone.startsWith('91')
      ? digitsOnlyPhone.slice(2)
      : digitsOnlyPhone;
  const incomeValue = Number(input.monthlyIncome.replace(/,/g, '').trim());

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6-9.';
  }

  if (!Number.isFinite(incomeValue) || incomeValue < 15000) {
    errors.monthlyIncome = 'Minimum monthly income of ₹15,000 is required.';
  }

  if (!input.purpose.trim()) {
    errors.purpose = 'Please select a loan purpose.';
  }

  return errors;
}

export function generateReferenceId(seedTimestamp: number = Date.now()): string {
  const tail = String(seedTimestamp).slice(-6);
  return `BF-${tail}`;
}
