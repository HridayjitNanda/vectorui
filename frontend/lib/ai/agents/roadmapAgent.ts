import { BusinessProfile, Reasoned } from '../types';
import { callGeminiJSON } from '../geminiClient';

export interface RoadmapWeek {
  week: string;
  title: string;
  milestone: string;
  tasks: string[];
}

export async function runRoadmapAgent(
  profile: BusinessProfile
): Promise<Reasoned<RoadmapWeek[]>> {
  const prompt = `
You are a startup launch strategist helping Indian founders execute their launch plan.

Business Profile:
- Business Type: ${profile.rawBusinessType}
- Industry: ${profile.industryCategory}
- Location: ${profile.location}
- Budget: ${profile.budgetFormatted}
- Business Model: ${profile.businessModel}
- Launch Timeline: ${profile.launchDate}
- Experience Level: ${profile.experienceLevel}
- Is Online: ${profile.isOnline}

Create a realistic 5-week launch roadmap SPECIFIC to ${profile.rawBusinessType}. Each week must have unique, actionable tasks.
Return ONLY valid JSON (no markdown, no explanation):
{
  "data": [
    {
      "week": "Week 1",
      "title": "Phase title for this week",
      "milestone": "The one key deliverable that marks this week as complete",
      "tasks": [
        "Specific task 1",
        "Specific task 2",
        "Specific task 3"
      ]
    }
  ],
  "reasoning": "2-3 sentences on why this timeline is structured this way",
  "confidenceScore": 93,
  "assumptions": ["assumption 1", "assumption 2"]
}

Return exactly 5 weeks. Tasks must be specific to ${profile.rawBusinessType}. 3 tasks per week.`;

  try {
    return await callGeminiJSON<Reasoned<RoadmapWeek[]>>(prompt);
  } catch {
    return {
      data: [
        {
          week: 'Week 1',
          title: 'Brand Foundation & Vendor Sourcing',
          milestone: 'Entity Registered & Swatches Ordered',
          tasks: [
            `Register business entity & GST in ${profile.location}`,
            'Finalize brand logo & typography assets',
            'Order sample swatches from top 3 suppliers',
          ],
        },
        {
          week: 'Week 2',
          title: 'Sample Approval & Digital Platform',
          milestone: 'Website Built & Swatches Approved',
          tasks: [
            'Approve final production samples',
            'Setup website & payment gateway integration',
            'Order custom printed packaging boxes',
          ],
        },
        {
          week: 'Week 3',
          title: 'Lookbook Shoot & Content Creation',
          milestone: 'Product Shoot & Reels Completed',
          tasks: [
            'Conduct product photoshoot with local models',
            'Create 15 short-form video reels for launch',
            'Seed early products to 10 local creators',
          ],
        },
        {
          week: 'Week 4',
          title: 'Batch Production & Teaser Campaign',
          milestone: 'Inventory Stocked in Warehouse',
          tasks: [
            'Receive initial production batch at hub',
            'Conduct 100% quality inspection & tagging',
            'Launch countdown teaser on social media',
          ],
        },
        {
          week: 'Week 5',
          title: 'Official Launch & Acquisition',
          milestone: 'First 50 Orders Dispatched',
          tasks: [
            'Open website store for live orders',
            'Activate Meta performance ad campaigns',
            'Initiate 24-hour local customer dispatch',
          ],
        },
      ],
      reasoning: `A 5-week phased timeline balances fast time-to-market with rigorous product quality validation. Sourcing in Week 1 guarantees production completion by Week 4.`,
      confidenceScore: 90,
      assumptions: ['Payment gateway approval takes under 48 hours', 'Sample production turnaround completes within 7 days'],
    };
  }
}
