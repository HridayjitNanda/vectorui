import { LocationMapPin, SupplierComparisonCard } from './types';
import { NormalizedProfile } from '../vde/types';

export function getMapLocationPins(profile: NormalizedProfile): LocationMapPin[] {
  return [
    {
      id: 'pin-1',
      name: `${profile.city} Prime Commercial Hub`,
      category: 'Recommended Area',
      lat: 30.7333,
      lng: 76.7794,
      address: `Sector 17 / Main High-Street, ${profile.city}`,
      footTrafficScore: 92,
      estimatedRentFormatted: '₹45,000 / mo',
      keyAdvantage: 'Highest foot traffic density & student demographic cluster',
    },
    {
      id: 'pin-2',
      name: 'Competitor A (Establishment)',
      category: 'Competitor',
      lat: 30.7400,
      lng: 76.7850,
      address: `Industrial Area Phase 1, ${profile.city}`,
      rating: 4.1,
      keyAdvantage: 'High review volume, but frequent stockout complaints',
    },
    {
      id: 'pin-3',
      name: 'Primary Fabric & Assembly Supplier',
      category: 'Supplier',
      lat: 30.7100,
      lng: 76.7500,
      address: `Textile & Manufacturing Zone, Near ${profile.city}`,
      keyAdvantage: 'Fast 2-day delivery turnaround & low MOQ of 100 units',
    },
    {
      id: 'pin-4',
      name: 'University Student & Gen-Z Cluster',
      category: 'Customer Cluster',
      lat: 30.7600,
      lng: 76.7700,
      address: `North Campus & Tech Park Zone, ${profile.city}`,
      footTrafficScore: 88,
      keyAdvantage: 'Ideal demographic for online waitlist & social ad targeting',
    },
  ];
}

export function getSupplierComparisonMatrix(profile: NormalizedProfile): SupplierComparisonCard[] {
  return [
    {
      id: 'sup-1',
      name: `Verified ${profile.city} Regional Manufacturer`,
      location: `${profile.city} Industrial Zone`,
      moqUnits: 100,
      unitCostFormatted: '₹340 / unit',
      unitCostNum: 340,
      shippingDays: 2,
      qualityScore: 94,
      reliabilityScore: 96,
      distanceKm: 12,
      bestFor: 'High Quality & Fast Local Turnaround',
    },
    {
      id: 'sup-2',
      name: 'National Bulk Textile Supplier',
      location: 'Tirupur / Ludhiana Hub',
      moqUnits: 300,
      unitCostFormatted: '₹260 / unit',
      unitCostNum: 260,
      shippingDays: 6,
      qualityScore: 88,
      reliabilityScore: 90,
      distanceKm: 240,
      bestFor: 'Lowest Unit Cost on Large Volume',
    },
    {
      id: 'sup-3',
      name: 'Eco-Craft Boutique Workshop',
      location: `Suburban ${profile.city}`,
      moqUnits: 50,
      unitCostFormatted: '₹420 / unit',
      unitCostNum: 420,
      shippingDays: 3,
      qualityScore: 98,
      reliabilityScore: 92,
      distanceKm: 18,
      bestFor: 'Premium Organic Materials & Small Batches',
    },
  ];
}
