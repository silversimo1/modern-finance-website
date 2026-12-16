export interface YearPoint {
  year: number;
  balance: number;
  contributed: number;
}

export function projectBalance(
  principal: number,
  monthly: number,
  annualRate: number,
  years: number,
  compoundsPerYear = 12
): YearPoint[] {
  const rate = annualRate / 100 / compoundsPerYear;
  const points: YearPoint[] = [];
  let balance = principal;
  let contributed = principal;
  points.push({ year: 0, balance, contributed });

  for (let y = 1; y <= years; y++) {
    for (let p = 0; p < compoundsPerYear; p++) {
      balance = balance * (1 + rate) + monthly;
      contributed += monthly;
    }
    points.push({ year: y, balance, contributed });
  }
  return points;
}

export function monthsToPayoff(
  balance: number,
  apr: number,
  monthlyPayment: number
): { months: number; totalInterest: number } | null {
  const r = apr / 100 / 12;
  const minPayment = balance * r;
  if (monthlyPayment <= minPayment) return null;

  let bal = balance;
  let totalInterest = 0;
  let months = 0;
  while (bal > 0.005 && months < 1200) {
    const interest = bal * r;
    bal = bal + interest - monthlyPayment;
    if (bal < 0) bal = 0;
    totalInterest += interest;
    months++;
  }
  return { months, totalInterest };
}

export function monthlyPayment(loan: number, annualRate: number, months: number): number {
  const r = annualRate / 100 / 12;
  if (r === 0) return loan / months;
  return (loan * r) / (1 - Math.pow(1 + r, -months));
}

export function yearsAndMonths(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y === 0) return `${m} mo`;
  if (m === 0) return `${y} yr${y > 1 ? 's' : ''}`;
  return `${y} yr${y > 1 ? 's' : ''} ${m} mo`;
}
