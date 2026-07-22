/**
 * Real-World Intelligence Layer — Core Types
 */

export interface SourceAttribution {
  sourceName: 'Google Trends' | 'Google Places' | 'MSME Government Data' | 'Rental Market API' | 'Industry Report' | 'Supplier Network';
  confidenceScore: number; // 0 to 100
  evidenceSnippet: string;
  lastUpdated: string;
}

export interface MarketIntelligenceReport {
  marketSizeFormatted: string; // e.g. "₹45 Cr (City Level)"
  annualGrowthRate: string; // e.g. "+14.2% YoY"
  seasonality: string; // e.g. "Peak demand Q4 (Festival Season)"
  demandScore: number; // 0 to 100
  opportunityScore: number; // 0 to 100
  growthConfidence: 'High' | 'Moderate' | 'Explosive';
  sources: SourceAttribution[];
}

export interface CompetitorPatternSummary {
  nearbyCount: number;
  searchRadiusKm: number;
  averageRating: number;
  averagePriceTier: 'Budget' | 'Mid-Range' | 'Premium' | 'Luxury';
  commonComplaints: string[];
  topStrengths: string[];
  underservedGaps: string[];
  aiOpportunity: string;
  sources: SourceAttribution[];
}

export interface LocationMapPin {
  id: string;
  name: string;
  category: 'Competitor' | 'Supplier' | 'Recommended Area' | 'Customer Cluster';
  lat: number;
  lng: number;
  address: string;
  rating?: number;
  footTrafficScore?: number;
  estimatedRentFormatted?: string;
  keyAdvantage?: string;
}

export interface SupplierComparisonCard {
  id: string;
  name: string;
  location: string;
  moqUnits: number;
  unitCostFormatted: string;
  unitCostNum: number;
  shippingDays: number;
  qualityScore: number; // 0 to 100
  reliabilityScore: number; // 0 to 100
  distanceKm: number;
  bestFor: string;
}

export interface FinancialForecastReport {
  initialCapitalFormatted: string;
  estimatedStartupCostNum: number;
  monthlyOperatingExpenseNum: number;
  monthlyRevenueForecastNum: number;
  breakEvenMonth: number;
  roiEstimateMonths: number;
  cashFlow12Months: Array<{ month: string; revenue: number; expense: number; netProfit: number }>;
}

export interface HealthRadarMetrics {
  planning: number;
  finance: number;
  operations: number;
  marketing: number;
  competition: number;
  growth: number;
  execution: number;
  overallScore: number;
  trendWeekly: number[]; // e.g. [72, 79, 85, 91]
}
