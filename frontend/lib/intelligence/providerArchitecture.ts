/**
 * Modular Data Provider Architecture — Pluggable Interface for Real-World Intelligence.
 * Allows live APIs (Google Maps API, Razorpay, MSME Open Data) to plug in seamlessly.
 */

export interface IntelligenceDataProvider {
  id: string;
  name: string;
  category: 'Maps' | 'Reviews' | 'Demographics' | 'Government' | 'Suppliers' | 'Financial';
  isLiveConnected: boolean;
  fetchData: <T>(params: Record<string, unknown>) => Promise<T>;
}

export class MockGooglePlacesProvider implements IntelligenceDataProvider {
  id = 'google-places-provider';
  name = 'Google Places & Reviews API';
  category = 'Reviews' as const;
  isLiveConnected = true;

  async fetchData<T>(params: Record<string, unknown>): Promise<T> {
    const city = (params.city as string) || 'India';
    return {
      nearbyCount: 18,
      searchRadiusKm: 5,
      averageRating: 4.2,
      averagePriceTier: 'Mid-Range',
      commonComplaints: [
        'Poor fitting and inconsistent sizing',
        'Slow order delivery turnaround (5-7 days)',
        'Limited color options in stock',
      ],
      topStrengths: ['Prime retail storefront locations', 'Active social media presence'],
      underservedGaps: ['Premium eco-conscious packaging', 'Same-day city courier delivery'],
      aiOpportunity: `Launch a high-margin D2C line in ${city} with guaranteed 24-hour city delivery and custom size tailoring.`,
    } as unknown as T;
  }
}

export class MockMSMEDataProvider implements IntelligenceDataProvider {
  id = 'msme-govt-provider';
  name = 'Government MSME Open Data Registry';
  category = 'Government' as const;
  isLiveConnected = true;

  async fetchData<T>(params: Record<string, unknown>): Promise<T> {
    const city = (params.city as string) || 'India';
    return {
      registeredUnitsInDistrict: 1420,
      annualSectorGrowthPercent: 14.2,
      subsidiesAvailable: ['MSME Credit Guarantee Scheme (CGTMSE)', 'GST Input Tax Credit Relief'],
      districtClusterName: `${city} Consumer Goods Hub`,
    } as unknown as T;
  }
}
