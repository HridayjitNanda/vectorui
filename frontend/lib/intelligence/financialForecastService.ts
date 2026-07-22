import { FinancialForecastReport, HealthRadarMetrics } from './types';
import { NormalizedProfile } from '../vde/types';

export function generateFinancialForecast(profile: NormalizedProfile): FinancialForecastReport {
  const startupCost = Math.round(profile.budgetValue * 0.45);
  const monthlyExpense = Math.round(profile.budgetValue * 0.12);
  const baseMonthlyRev = Math.round(profile.budgetValue * 0.22);

  const months = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'];
  const cashFlow = months.map((m, i) => {
    const revMultiplier = 0.5 + i * 0.15;
    const rev = Math.round(baseMonthlyRev * revMultiplier);
    const exp = Math.round(monthlyExpense * (1 + i * 0.04));
    return {
      month: m,
      revenue: rev,
      expense: exp,
      netProfit: rev - exp,
    };
  });

  return {
    initialCapitalFormatted: profile.budgetFormatted,
    estimatedStartupCostNum: startupCost,
    monthlyOperatingExpenseNum: monthlyExpense,
    monthlyRevenueForecastNum: baseMonthlyRev,
    breakEvenMonth: 3,
    roiEstimateMonths: 7,
    cashFlow12Months: cashFlow,
  };
}

export function computeHealthRadarMetrics(): HealthRadarMetrics {
  return {
    planning: 92,
    finance: 85,
    operations: 88,
    marketing: 90,
    competition: 84,
    growth: 89,
    execution: 87,
    overallScore: 88,
    trendWeekly: [72, 79, 85, 88],
  };
}
