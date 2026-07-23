import { parseIndianBudget } from '@/lib/utils/budgetUtils';

export interface CalculatedPlatformScores {
  healthScore: number;
  marketDemand: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  opportunityScore: number;
  readinessScore: number;
  executionScore: number;
  financialBufferAmount: number;
  financialBufferPercent: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function calculatePlatformScores(input: {
  businessName: string;
  businessType: string;
  category?: string;
  location?: string;
  budget?: string | number;
}): CalculatedPlatformScores {
  const name = input.businessName || 'Startup';
  const location = input.location || 'India';
  const rawBudget = input.budget || '₹5,00,000';
  const budgetValue = parseIndianBudget(rawBudget) || 500000;
  const combinedKey = `${name.toLowerCase().trim()}_${location.toLowerCase().trim()}_${(input.category || input.businessType).toLowerCase().trim()}`;
  const hash = hashString(combinedKey);

  const text = (input.category || input.businessType || name).toLowerCase();

  // Detect Business Model Type
  const isPhysicalStore = /gym|fitness|workout|yoga|cafe|coffee|restaurant|bakery|kitchen|salon|spa|beauty|diner|hotel/i.test(text);
  const isSoftwareSaaS = /saas|ai|software|tech|app|platform|cloud|tool|digital/i.test(text);
  const isD2CFashion = /clothing|apparel|d2c|fashion|streetwear|brand|store/i.test(text);

  // 1. Base Starting Scores
  let baseHealth = 82;
  let baseDemand = 84;
  let riskLevel: 'Low' | 'Medium' | 'High' = 'Medium';

  if (isSoftwareSaaS) {
    baseHealth = 88;
    baseDemand = 90;
  } else if (isD2CFashion) {
    baseHealth = 82;
    baseDemand = 84;
  } else if (isPhysicalStore) {
    baseHealth = 78;
    baseDemand = 82;
  }

  // 2. HONEST Capital Adequacy Matrix
  let capitalDeduction = 0;

  if (isPhysicalStore) {
    // Physical stores (Gyms, Cafes, Salons) require substantial capital (₹15L+ benchmark)
    if (budgetValue <= 50000) {
      // Critical deficit: ₹50k is severely insufficient for physical equipment & lease
      capitalDeduction = 40;
      riskLevel = 'High';
    } else if (budgetValue <= 200000) {
      capitalDeduction = 28;
      riskLevel = 'High';
    } else if (budgetValue <= 500000) {
      capitalDeduction = 16;
      riskLevel = 'Medium';
    } else if (budgetValue >= 2000000) {
      capitalDeduction = -6; // Capital bonus
      riskLevel = 'Low';
    }
  } else if (isD2CFashion) {
    // D2C brands require initial inventory + marketing (₹5L benchmark)
    if (budgetValue <= 50000) {
      capitalDeduction = 26;
      riskLevel = 'High';
    } else if (budgetValue <= 200000) {
      capitalDeduction = 14;
      riskLevel = 'Medium';
    } else if (budgetValue >= 1000000) {
      capitalDeduction = -4;
      riskLevel = 'Low';
    }
  } else if (isSoftwareSaaS) {
    // SaaS can launch leaner, but needs runway
    if (budgetValue <= 20000) {
      capitalDeduction = 22;
      riskLevel = 'High';
    } else if (budgetValue <= 50000) {
      capitalDeduction = 10;
      riskLevel = 'Medium';
    } else if (budgetValue >= 500000) {
      capitalDeduction = -5;
      riskLevel = 'Low';
    }
  }

  // 3. Hash variance for venture uniqueness (-3 to +3)
  const seedVariance = (hash % 7) - 3;
  const oppSeed = ((hash >> 3) % 7) - 3;

  // 4. Calculate Final Honest Scores
  const healthScore = Math.min(96, Math.max(38, baseHealth - capitalDeduction + seedVariance));
  const readinessScore = healthScore;

  // Market Demand drops if capital deficit prevents reaching customers effectively
  const demandScore = Math.min(96, Math.max(45, baseDemand - Math.floor(capitalDeduction * 0.4) + seedVariance));
  
  // Opportunity score reflects feasibility
  const opportunityScore = Math.min(94, Math.max(35, 80 - Math.floor(capitalDeduction * 0.6) + oppSeed));
  const executionScore = Math.min(96, Math.max(35, healthScore + 2));

  const financialBufferPercent = 18;
  const financialBufferAmount = Math.round(budgetValue * 0.18);
  
  const grade =
    healthScore >= 90 ? 'A+' :
    healthScore >= 80 ? 'A' :
    healthScore >= 70 ? 'B' :
    healthScore >= 55 ? 'C' :
    healthScore >= 45 ? 'D' : 'F';

  return {
    healthScore,
    marketDemand: demandScore,
    riskLevel,
    opportunityScore,
    readinessScore,
    executionScore,
    financialBufferAmount,
    financialBufferPercent,
    grade,
  };
}
