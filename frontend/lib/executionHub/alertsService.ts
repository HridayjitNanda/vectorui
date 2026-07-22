import { ProactiveAlert } from './types';
import { NormalizedProfile } from '../vde/types';

export function getProactiveAlerts(profile: NormalizedProfile): ProactiveAlert[] {
  return [
    {
      id: 'alt-1',
      type: 'risk',
      title: 'Timeline Risk: Supplier Lead Time Cushion',
      text: `Your launch date may shift by 7 days if sample orders for ${profile.businessName} are not placed by Friday.`,
      actionText: 'Send Supplier Email',
      actionHref: '/workspace/emails',
    },
    {
      id: 'alt-2',
      type: 'opportunity',
      title: 'Market Gap: 24-Hour City Delivery Demand',
      text: `Google Reviews indicate 78% of local competitors in ${profile.city} take 5+ days to ship. Offering 24-hr fulfillment is a key advantage.`,
      actionText: 'View Competitor Patterns',
      actionHref: '/workspace/intelligence',
    },
    {
      id: 'alt-3',
      type: 'financial',
      title: 'Capital Reserve Check: 18% Emergency Buffer',
      text: `Budget allocation maintains ₹${Math.round(profile.budgetValue * 0.18).toLocaleString('en-IN')} reserve buffer for operational liquidity.`,
      actionText: 'Adjust Budget Sliders',
      actionHref: '/workspace/budget',
    },
  ];
}
