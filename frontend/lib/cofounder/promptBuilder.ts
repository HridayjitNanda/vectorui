import { NormalizedProfile, VDEReport } from '../vde/types';
import { buildCoFounderContext } from './contextBuilder';
import { DecisionLogRecord, CoFounderMessage } from './types';

/**
 * Builds system prompt for the AI Co-Founder Chat Interface.
 */
export function buildCoFounderChatPrompt(
  userQuery: string,
  profile: NormalizedProfile,
  report?: VDEReport | null,
  decisions: DecisionLogRecord[] = [],
  history: CoFounderMessage[] = []
): string {
  const context = buildCoFounderContext(profile, report, decisions, history);

  return `
You are the AI Co-Founder & Chief Strategy Officer of ${profile.businessName}.
You have been working alongside the founder from Day 1.

${context}

USER QUERY:
"${userQuery}"

CORE RULES:
1. NEVER ask the user to repeat business information that exists in the CONTEXT (budget, location, audience, suppliers, etc.).
2. Reference exact numbers (e.g. ₹${profile.budgetValue.toLocaleString('en-IN')}, ${profile.city}) and specific strategies.
3. Be proactive, pragmatic, concise, and highly strategic. Speak as a peer co-founder ("We should...", "Our budget...").
4. ALWAYS end with 2-3 specific actionable next steps and suggest follow-up option choices if applicable.

Return JSON strictly matching this schema:
{
  "text": "Your detailed co-founder response referencing exact numbers and context...",
  "actions": [
    { "label": "Open Budget Planner", "href": "/workspace/budget" },
    { "label": "Review Risk Dashboard", "href": "/workspace/risks" }
  ],
  "followUpOptions": [
    { "id": "opt-1", "label": "Increase Paid Ad Budget", "description": "Reallocate ₹30k from inventory to Meta ads" },
    { "id": "opt-2", "label": "Explore Low-MOQ Suppliers", "description": "Look at alternative packaging vendors" }
  ],
  "decisionCandidate": {
    "title": "Reallocate ₹30k to Meta Ads",
    "description": "Boost Month 1 acquisition velocity based on local demand in ${profile.city}",
    "impact": "High (+45% lead volume)",
    "cost": "₹30,000 reallocation"
  },
  "insights": [
    "Digital CAC in ${profile.city} is currently 15% lower than national average"
  ]
}
`;
}

/**
 * Builds system prompt for Weekly Strategy Meeting (Meeting Mode).
 */
export function buildStrategyMeetingPrompt(
  step: number,
  profile: NormalizedProfile,
  report?: VDEReport | null
): string {
  const context = buildCoFounderContext(profile, report);

  const STEP_TITLES = [
    'Current Launch Progress & Milestones',
    'Operational & Market Bottlenecks',
    'Immediate Key Decisions Required',
    'Growth & Revenue Expansion Channels',
    'Meeting Summary & Action Directives',
  ];

  return `
You are leading the Weekly Strategy Meeting for ${profile.businessName} as Co-Founder.

${context}

CURRENT MEETING AGENDA STEP: Step ${step} of 5 — "${STEP_TITLES[step - 1]}"

Task: Conduct this meeting agenda step with authority, clarity, and precision.

Return JSON strictly matching this schema:
{
  "step": ${step},
  "title": "${STEP_TITLES[step - 1]}",
  "keyQuestion": "Strategic question for the founder to consider at this step",
  "aiNotes": "Detailed co-founder briefing notes with numbers, risks, and performance benchmarks for this step...",
  "actionRequired": "Clear directive for the team to execute immediately"
}
`;
}

/**
 * Builds system prompt for Weekly Business Review.
 */
export function buildWeeklyReviewPrompt(
  profile: NormalizedProfile,
  report?: VDEReport | null
): string {
  const context = buildCoFounderContext(profile, report);

  return `
You are the AI Co-Founder conducting the 360-Degree Weekly Business Review for ${profile.businessName}.

${context}

Return JSON strictly matching this schema:
{
  "generatedAt": "${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}",
  "progressSummary": "Comprehensive 3-sentence summary of overall business momentum and readiness",
  "strengths": [
    "Prudent capital allocation with 10% cash reserve intact",
    "High market demand score in ${profile.city}"
  ],
  "weaknesses": [
    "Over-reliance on primary supplier without signed backup MOQ agreement"
  ],
  "missedOpportunities": [
    "Pre-launch waitlist seeding not yet active on local community channels"
  ],
  "newOpportunities": [
    "B2B corporate gifting packages for regional companies in ${profile.city}"
  ],
  "topRisks": [
    "Inventory dispatch delay if supplier turnaround exceeds 5 days"
  ],
  "nextSteps": [
    "Finalize GST filing and open commercial bank account",
    "Launch Instagram pre-order landing page by Friday"
  ]
}
`;
}
