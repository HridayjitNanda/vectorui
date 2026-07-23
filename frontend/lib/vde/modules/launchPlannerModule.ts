import { NormalizedProfile, VDEModuleResult, LaunchPlannerData } from '../types';
import { buildLaunchPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export function computeDynamicLaunchPlanner(profile: NormalizedProfile): LaunchPlannerData {
  const name = profile.businessName || 'Venture';
  const location = profile.city || 'India';
  const category = (profile.industry || profile.businessType || '').toLowerCase();

  const timelineRaw = String(
    profile.timeline ||
    profile.rawAnswers?.launch_date ||
    profile.rawAnswers?.mvp_timeline ||
    profile.rawAnswers?.timeline ||
    '1-3-months'
  ).toLowerCase().trim();

  // Convert timeline selection to exact number of weeks
  let totalWeeks = 8; // Default for 1-3 months
  if (timelineRaw === '1-month' || /within 1 month|1 month|4 week/i.test(timelineRaw)) totalWeeks = 4;
  else if (timelineRaw === '1-3-months' || /1–3 months|1-3 months|2 month|8 week/i.test(timelineRaw)) totalWeeks = 8;
  else if (timelineRaw === '3-6-months' || /3–6 months|3-6 months|3 month|12 week/i.test(timelineRaw)) totalWeeks = 12;
  else if (timelineRaw === '6-plus-months' || /6\+ months|6 month|16 week/i.test(timelineRaw)) totalWeeks = 16;
  else if (/1\s*week/i.test(timelineRaw)) totalWeeks = 1;
  else if (/2\s*week/i.test(timelineRaw)) totalWeeks = 2;
  else if (/3\s*week/i.test(timelineRaw)) totalWeeks = 3;
  else if (/5\s*week/i.test(timelineRaw)) totalWeeks = 5;
  else if (/6\s*week/i.test(timelineRaw)) totalWeeks = 6;
  else if (/7\s*week/i.test(timelineRaw)) totalWeeks = 7;

  // Category specific task generator
  const isTech = /saas|ai|software|tech|app|platform|digital/i.test(category);
  const isFood = /cafe|coffee|restaurant|food|bakery|kitchen|bistro/i.test(category);
  const isFashion = /clothing|apparel|d2c|fashion|wear|streetwear/i.test(category);

  const milestoneTemplates = [
    {
      title: 'Brand & Legal Setup',
      milestone: 'Entity & Domain Active',
      tasks: [
        `Register ${name} entity & GST in ${location}`,
        `Secure ${name.toLowerCase().replace(/\s+/g, '')}.com & social handles`,
        isFood ? 'Apply for FSSAI food business license' : isTech ? 'Setup cloud AWS architecture & SSL' : 'Order fabric swatches & sample trims',
      ],
    },
    {
      title: 'Product & MVP Validation',
      milestone: isTech ? 'Alpha MVP Prototype Ready' : 'Initial Batch Ready',
      tasks: [
        isTech ? 'Build core authentication & API layer' : isFood ? 'Finalize signature menu & recipe costing' : 'Approve final garment fit & sample stitching',
        'Set up online store / app landing page',
        'Integrate Stripe / Razorpay payment gateway',
      ],
    },
    {
      title: 'Infrastructure & Packaging',
      milestone: 'Supply Chain Operational',
      tasks: [
        isFood ? 'Lease commercial kitchen / cafe space' : isTech ? 'Deploy staging & production environments' : 'Order custom branded packaging & mailers',
        `Contract local ${location} logistics & delivery partners`,
        'Quality check & tag initial inventory batch',
      ],
    },
    {
      title: 'Creator Seeding & Waitlist',
      milestone: '200+ Waitlist Leads',
      tasks: [
        `Send product kits to 15 regional micro-creators in ${location}`,
        'Produce high-converting Instagram reels & video ads',
        'Set up automated welcome email sequence',
      ],
    },
    {
      title: 'Soft Launch & Beta Testing',
      milestone: 'Early Customer Feedback',
      tasks: [
        `Invite first 50 beta users in ${location}`,
        'Collect qualitative user feedback & fix bugs',
        'Optimize mobile checkout conversion funnel',
      ],
    },
    {
      title: 'Official Commercial Launch',
      milestone: `First ${isTech ? '50 Signups' : '50 Orders'} Shipped`,
      tasks: [
        `Go live with ${name} across all channels`,
        'Turn on targeted Meta & Google performance ad campaigns',
        'Fulfill customer orders within 24-48 hours',
      ],
    },
    {
      title: 'Ad Optimization & Unit Economics',
      milestone: 'Positive CAC & ROAS',
      tasks: [
        'Analyze Week 1 customer acquisition cost (CAC)',
        'Scale top 2 winning ad creative variations',
        'Implement post-purchase feedback survey',
      ],
    },
    {
      title: 'Retention & Repeat Customer Flow',
      milestone: '30% Repeat Order Rate',
      tasks: [
        'Launch WhatsApp & Email automated re-engagement',
        'Introduce customer loyalty rewards program',
        'Release second product drop / feature update',
      ],
    },
    {
      title: 'Operations & Team Scaling',
      milestone: 'Process Efficiency +40%',
      tasks: [
        `Onboard first customer support specialist in ${location}`,
        'Automate inventory sync & invoice generation',
        'Re-negotiate volume discounts with primary suppliers',
      ],
    },
    {
      title: 'Community & Brand Ambassador Growth',
      milestone: '10K Followers & Active Community',
      tasks: [
        'Sign 5 long-term brand ambassador partners',
        'Run monthly user-generated content (UGC) contest',
        isFood ? `Host local tasting event in ${location}` : 'Host product launch livestream',
      ],
    },
    {
      title: 'Financial Review & Margin Optimization',
      milestone: 'Month-on-Month Profitability',
      tasks: [
        'Audit operational burn rate vs net revenue',
        'Re-invest 30% gross profit into ad acquisition',
        'Reconcile monthly GST & vendor accounts',
      ],
    },
    {
      title: 'Product Line & Channel Expansion',
      milestone: 'New Revenue Stream Active',
      tasks: [
        `Launch ${isTech ? 'Enterprise B2B plan' : isFood ? 'Corporate catering / delivery packs' : 'New seasonal collection'}`,
        'Cross-sell new offerings to existing customer list',
        'Explore offline pop-ups or B2B retail partnerships',
      ],
    },
    {
      title: 'Regional Market Expansion',
      milestone: 'Presence in 3 New Cities',
      tasks: [
        `Identify top 3 expansion cities outside ${location}`,
        'Localize ad copy & messaging for regional markets',
        'Partner with regional fulfillment hubs',
      ],
    },
    {
      title: 'PR & Media Authority',
      milestone: '3 Major Press Mentions',
      tasks: [
        'Pitch founder journey to Indian tech & business press',
        'Submit venture to regional startup awards',
        'Publish case study on customer success story',
      ],
    },
    {
      title: 'Investor Pitch & Metrics Deck',
      milestone: 'Pitch Deck & Data Room Ready',
      tasks: [
        'Compile traction, cohort retention & unit economics',
        'Build 12-month financial projection model',
        'Schedule pitch meetings with angel investor network',
      ],
    },
    {
      title: 'Strategic Scaling & Partnership',
      milestone: 'Series-A Scale Ready',
      tasks: [
        'Set 2x revenue growth target for next quarter',
        'Expand core leadership & engineering team',
        'Execute institutional fundraising or strategic partnership',
      ],
    },
  ];

  return milestoneTemplates.slice(0, totalWeeks).map((m, idx) => ({
    week: `Week ${idx + 1}`,
    title: m.title,
    milestone: m.milestone,
    tasks: m.tasks,
  }));
}

export async function runLaunchPlannerModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<LaunchPlannerData>> {
  const prompt = buildLaunchPrompt(profile);
  const fallback = computeDynamicLaunchPlanner(profile);

  return executeVDEModule<LaunchPlannerData>(
    'launchPlanner',
    prompt,
    profile,
    fallback,
    `${fallback.length}-Week Customized Launch Roadmap`,
    `Step-by-step launch execution roadmap for ${profile.businessName} over ${fallback.length} weeks`
  );
}
