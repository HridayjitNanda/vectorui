/**
 * Indian Budget Utility Module
 * Guarantees that all budget values are parsed to exact numeric INR values (e.g. 200000)
 * and formatted in Indian Numbering System (e.g. ₹2,00,000).
 */

export const SLIDER_BUDGET_VALUES: number[] = [
  50000,    // 0: Under ₹50K
  100000,   // 1: ₹1 Lakh
  200000,   // 2: ₹2 Lakhs
  500000,   // 3: ₹5 Lakhs
  1000000,  // 4: ₹10 Lakhs
  2500000,  // 5: ₹25 Lakhs
  5000000,  // 6: ₹50 Lakhs
  10000000, // 7: ₹1 Crore
  20000000, // 8: ₹2 Crore
  50000000, // 9: ₹5 Crore
  100000000 // 10: ₹10 Crore+
];

/**
 * Converts any numeric INR amount into Indian Currency Format.
 * Example: 200000 -> "₹2,00,000"
 * Example: 1500000 -> "₹15,00,000"
 * Example: 10000000 -> "₹1,00,00,000"
 */
export function formatIndianCurrency(amount: number): string {
  if (isNaN(amount) || amount <= 0) return '₹0';
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

/**
 * Parses any budget input (slider index 0-10, string with units "2 Lakhs", "₹2,00,000", or numeric 200000)
 * into a full numeric INR integer.
 */
export function parseIndianBudget(input: string | number | undefined | null): number {
  if (input === undefined || input === null || input === '') return 500000;

  // If passed as number directly
  if (typeof input === 'number') {
    if (input >= 0 && input <= 10 && Number.isInteger(input)) {
      return SLIDER_BUDGET_VALUES[input] ?? 500000;
    }
    if (input > 100) return Math.round(input);
    if (input > 0 && input <= 100) return Math.round(input * 100000);
    return 500000;
  }

  const str = String(input).trim();
  if (!str) return 500000;

  // Check for explicit slider index string "0", "1", ... "10"
  if (/^\d+$/.test(str)) {
    const val = parseInt(str, 10);
    if (val >= 0 && val <= 10) {
      return SLIDER_BUDGET_VALUES[val] ?? 500000;
    }
    if (val > 100) return val;
    if (val > 0 && val <= 100) return val * 100000;
  }

  const lower = str.toLowerCase();

  // Match unit multipliers
  if (lower.includes('crore') || lower.includes('cr')) {
    const match = lower.match(/[\d.]+/);
    if (match) {
      const num = parseFloat(match[0]);
      return Math.round(num * 10000000);
    }
  }

  if (lower.includes('lakh') || lower.includes('lac') || lower.includes('l')) {
    const match = lower.match(/[\d.]+/);
    if (match) {
      const num = parseFloat(match[0]);
      return Math.round(num * 100000);
    }
  }

  if (lower.includes('thousand') || lower.includes('k')) {
    const match = lower.match(/[\d.]+/);
    if (match) {
      const num = parseFloat(match[0]);
      return Math.round(num * 1000);
    }
  }

  // Extract raw digits
  const rawNum = parseInt(str.replace(/[^0-9]/g, ''), 10);
  if (isNaN(rawNum) || rawNum <= 0) return 500000;

  if (rawNum <= 100) {
    return rawNum * 100000;
  }

  return rawNum;
}
