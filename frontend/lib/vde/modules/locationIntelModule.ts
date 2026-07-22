import { NormalizedProfile, VDEModuleResult, LocationIntelData } from '../types';
import { buildLocationPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runLocationIntelModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<LocationIntelData>> {
  const prompt = buildLocationPrompt(profile);
  const fallback: LocationIntelData = profile.isOnline
    ? {
        isOffline: false,
        onlineZones: {
          recommendedWarehouse: `${profile.city} Outer Industrial Logistics Park`,
          fulfillmentCenters: ['Primary Metro Warehouse Hub', 'Regional Dark Store'],
          shippingZones: ['Zone A Metro (24h)', 'Zone B National (48h)'],
          targetCities: [profile.city, 'Mumbai', 'Delhi NCR', 'Bengaluru'],
        },
      }
    : {
        isOffline: true,
        offlineAreas: [
          {
            name: `${profile.city} Central Commercial District`,
            avgRent: '₹40,000 - ₹55,000/mo',
            footfall: 'High (10,000 daily)',
            nearbyCustomers: 'Target Demographic Hub',
            competition: 'Moderate',
            accessibility: 'Excellent public transport & main road',
            reason: `Optimal footfall-to-rent ratio for ${profile.businessType}`,
          },
          {
            name: `${profile.city} Growth Corridor`,
            avgRent: '₹25,000 - ₹35,000/mo',
            footfall: 'Medium-High',
            nearbyCustomers: 'Young professionals & families',
            competition: 'Low',
            accessibility: 'Ample parking & high visibility',
            reason: 'Lower overhead allows higher marketing spend',
          },
        ],
      };

  return executeVDEModule<LocationIntelData>(
    'locationIntel',
    prompt,
    profile,
    fallback,
    profile.isOnline ? 'E-Commerce & Logistics Plan' : 'Commercial Location Analysis',
    `Location and logistics strategy for ${profile.city}`
  );
}
