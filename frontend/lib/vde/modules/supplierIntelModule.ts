import { NormalizedProfile, VDEModuleResult, SupplierIntelData } from '../types';
import { buildSupplierPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runSupplierIntelModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<SupplierIntelData>> {
  const prompt = buildSupplierPrompt(profile);
  const fallback: SupplierIntelData = [
    {
      id: 'sup-1',
      name: 'Primary Industrial Vendor',
      category: 'Primary Materials',
      location: `${profile.city} Regional Sourcing Hub`,
      moq: '100 Units',
      qualityRating: 5,
      estimatedCost: 'Competitive Wholesale Rate',
      shippingTime: '3-5 Days',
      icon: '🏭',
    },
    {
      id: 'sup-2',
      name: 'Custom Packaging Corp',
      category: 'Packaging',
      location: 'Pan-India',
      moq: '200 Units',
      qualityRating: 4,
      estimatedCost: '₹20/unit',
      shippingTime: '2-4 Days',
      icon: '📦',
    },
  ];

  return executeVDEModule<SupplierIntelData>(
    'supplierIntel',
    prompt,
    profile,
    fallback,
    'Supplier & Vendor Procurement Database',
    `Vetted suppliers for ${profile.businessType}`
  );
}
