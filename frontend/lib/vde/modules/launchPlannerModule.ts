import { NormalizedProfile, VDEModuleResult, LaunchPlannerData } from '../types';
import { buildLaunchPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runLaunchPlannerModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<LaunchPlannerData>> {
  const prompt = buildLaunchPrompt(profile);
  const fallback: LaunchPlannerData = [
    {
      week: 'Week 1',
      title: 'Setup & Compliance',
      milestone: 'Legal entity & domain active',
      tasks: ['Complete GST registration', 'Order initial product samples', 'Secure social handles & domain'],
    },
    {
      week: 'Week 2',
      title: 'Branding & Platform',
      milestone: 'Storefront ready',
      tasks: ['Finalize logo & packaging design', 'Build online store / POS', 'Product catalog photoshoot'],
    },
    {
      week: 'Week 3',
      title: 'Inventory & QC',
      milestone: 'Stock inspected & packaged',
      tasks: ['Receive and inspect inventory batch', 'Package items in branded boxes', 'Setup delivery APIs'],
    },
    {
      week: 'Week 4',
      title: 'Pre-Launch Campaign',
      milestone: 'Waitlist of 200+ leads',
      tasks: ['Launch teaser social page', 'Send sample kits to 10 local creators', 'Setup automated welcome emails'],
    },
    {
      week: 'Week 5',
      title: 'Commercial Launch',
      milestone: '50+ Month 1 Orders Goal',
      tasks: ['Activate paid ad campaign & open checkout', 'Fulfill orders within 24h', 'Collect early customer reviews'],
    },
  ];

  return executeVDEModule<LaunchPlannerData>(
    'launchPlanner',
    prompt,
    profile,
    fallback,
    '5-Week Launch Roadmap',
    `Step-by-step launch timeline for ${profile.businessName}`
  );
}
