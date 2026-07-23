import { LocationMapPin, SupplierComparisonCard } from './types';
import { NormalizedProfile } from '../vde/types';

export function getMapLocationPins(profile: NormalizedProfile): LocationMapPin[] {
  const city = profile.city || 'Pune';
  const category = (profile.industry || profile.businessType || 'Venture').toLowerCase();
  const isTech = /saas|ai|software|tech|app|platform/i.test(category);
  const isFood = /cafe|coffee|restaurant|food|bakery|kitchen/i.test(category);

  return [
    {
      id: 'pin-1',
      name: `${city} Central Commercial High-Street`,
      category: 'Recommended Area',
      lat: 18.5204,
      lng: 73.8567,
      address: `Main Commercial Avenue, ${city}`,
      footTrafficScore: 94,
      estimatedRentFormatted: '₹48,000 / mo',
      keyAdvantage: 'Highest organic footfall & premium customer demographic',
      rating: 4.9,
    },
    {
      id: 'pin-2',
      name: `${city} Suburb & Growth Corridor`,
      category: 'Recommended Area',
      lat: 18.5500,
      lng: 73.8200,
      address: `IT Park Hub Corridor, ${city}`,
      footTrafficScore: 88,
      estimatedRentFormatted: '₹32,000 / mo',
      keyAdvantage: 'Lower rental overhead with high average order value',
      rating: 4.7,
    },
    {
      id: 'pin-3',
      name: isTech ? 'Market Leader SaaS Competitor' : isFood ? 'Popular Local Specialty Cafe' : 'Established Market Competitor A',
      category: 'Competitor',
      lat: 18.5300,
      lng: 73.8400,
      address: `Central Business District, ${city}`,
      rating: 4.3,
      keyAdvantage: 'High brand awareness, but 5-7 day delivery complaint rate',
    },
    {
      id: 'pin-4',
      name: 'Challenger Competitor B',
      category: 'Competitor',
      lat: 18.5100,
      lng: 73.8700,
      address: `East Metro Plaza, ${city}`,
      rating: 4.1,
      keyAdvantage: 'Discount pricing model with inconsistent stock availability',
    },
    {
      id: 'pin-5',
      name: `Primary Regional ${isTech ? 'AWS/Cloud Data' : isFood ? 'Roastery & Packaging' : 'Fabric & Production'} Supplier`,
      category: 'Supplier',
      lat: 18.4900,
      lng: 73.8300,
      address: `Industrial & Logistics Park, ${city}`,
      rating: 4.8,
      keyAdvantage: 'Fast 24-hour dispatch turnaround & low MOQ terms',
    },
    {
      id: 'pin-6',
      name: 'Secondary Logistics & Fulfillment Center',
      category: 'Supplier',
      lat: 18.5600,
      lng: 73.8800,
      address: `Logistics Node 4, Near ${city}`,
      rating: 4.6,
      keyAdvantage: 'Pan-India metro delivery integration with 99% SLA',
    },
    {
      id: 'pin-7',
      name: 'Gen-Z & University Student Cluster',
      category: 'Customer Cluster',
      lat: 18.5400,
      lng: 73.8300,
      address: `University Campus & Youth Hub, ${city}`,
      footTrafficScore: 91,
      keyAdvantage: 'High social media adoption & impulse buying frequency',
    },
    {
      id: 'pin-8',
      name: 'Tech & Corporate Professional Cluster',
      category: 'Customer Cluster',
      lat: 18.5700,
      lng: 73.9100,
      address: `Cyber City Tech Park, ${city}`,
      footTrafficScore: 89,
      keyAdvantage: 'High disposable income & high customer lifetime value',
    },
  ];
}

export function getSupplierComparisonMatrix(profile: NormalizedProfile): SupplierComparisonCard[] {
  const city = profile.city || 'Pune';
  return [
    {
      id: 'sup-1',
      name: `Verified ${city} Regional Vendor`,
      location: `${city} Industrial Zone`,
      moqUnits: 100,
      unitCostFormatted: '₹340 / unit',
      unitCostNum: 340,
      shippingDays: 2,
      qualityScore: 94,
      reliabilityScore: 96,
      distanceKm: 12,
      bestFor: 'Fast local dispatch & low MOQ',
    },
    {
      id: 'sup-2',
      name: 'National Wholesale Manufacturer',
      location: 'Mumbai Hub',
      moqUnits: 500,
      unitCostFormatted: '₹260 / unit',
      unitCostNum: 260,
      shippingDays: 4,
      qualityScore: 92,
      reliabilityScore: 94,
      distanceKm: 145,
      bestFor: 'Bulk volume cost savings',
    },
    {
      id: 'sup-3',
      name: 'Express Eco-Packaging Co.',
      location: `${city} Metro`,
      moqUnits: 250,
      unitCostFormatted: '₹14 / unit',
      unitCostNum: 14,
      shippingDays: 1,
      qualityScore: 98,
      reliabilityScore: 99,
      distanceKm: 8,
      bestFor: 'Custom branded unboxing & sustainability',
    },
  ];
}
