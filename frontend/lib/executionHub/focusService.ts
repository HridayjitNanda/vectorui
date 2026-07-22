import { TodaysFocusAction } from './types';
import { NormalizedProfile } from '../vde/types';

export function getTodaysFocusActions(profile: NormalizedProfile): TodaysFocusAction[] {
  return [
    {
      id: 'f-1',
      title: 'Finalize Regional Supplier Selection & Sample Order',
      reason: `Commercial launch in ${profile.city} is blocked until sample quality and MOQ terms are approved.`,
      priority: 'High',
      estimatedTime: '15 mins',
      actionType: 'Review Suppliers',
      href: '/workspace/suppliers',
    },
    {
      id: 'f-2',
      title: 'Review Pre-Launch Marketing & Influencer Seeding Plan',
      reason: `Waitlist collection is behind schedule for Month 1 launch.`,
      priority: 'High',
      estimatedTime: '20 mins',
      actionType: 'Generate Brand Kit',
      href: '/workspace/branding',
    },
    {
      id: 'f-3',
      title: 'Generate Executive Business Plan Document',
      reason: 'Required for GST business account registration and bank compliance.',
      priority: 'Medium',
      estimatedTime: '10 mins',
      actionType: 'Generate Plan',
      href: '/workspace/documents',
    },
  ];
}
