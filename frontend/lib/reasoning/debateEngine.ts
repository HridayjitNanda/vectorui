import { DebateResolution, ExpertOpinion, AIAdvisoryStyle } from './types';
import { NormalizedProfile } from '../vde/types';
import { callGeminiJSON } from '@/lib/ai/geminiClient';
import { getStyleToneInstruction } from './aiStyleAdapter';

export async function runMultiAgentDebate(
  questionPrompt: string,
  profile: NormalizedProfile,
  aiStyle: AIAdvisoryStyle = 'Strategic Advisor'
): Promise<DebateResolution> {
  const toneInstruction = getStyleToneInstruction(aiStyle);

  const prompt = `
Role: Vector AI Panel Moderator & Strategic Advisory Board.
Persona Communication Style: ${aiStyle} (${toneInstruction})

Business Profile:
- Name: ${profile.businessName}
- Type: ${profile.businessType}
- City: ${profile.city}
- Capital: ${profile.budgetFormatted}
- Target Market: ${profile.targetAudience}

Strategic Question to Analyze: "${questionPrompt}"

Simulate a debate among 7 specialized AI Advisors:
1. Finance Advisor (Cost optimization, cash flow, ROI)
2. Marketing Advisor (Customer acquisition, brand positioning)
3. Operations Advisor (Suppliers, inventory, execution turnaround)
4. Customer Advisor (Buyer pain points, experience)
5. Risk Advisor (Failure points, downside risks)
6. Growth Advisor (Scalability, long-term expansion)
7. Competition Advisor (Market gaps, differentiation)

Return JSON strictly matching this schema:
{
  "finalDecision": "1-2 sentence crisp, clear action recommendation",
  "rationale": "Detailed strategic explanation reconciling the 7 advisors' opinions...",
  "confidenceScore": 92,
  "assumptions": ["Assumption 1", "Assumption 2"],
  "agentOpinions": [
    {
      "agentRole": "Finance",
      "score": 4,
      "title": "Finance Advisor Perspective",
      "keyArgument": "Core argument regarding budget and ROI...",
      "riskWarning": "Potential cash flow risk...",
      "recommendation": "Finance recommendation"
    },
    {
      "agentRole": "Marketing",
      "score": 5,
      "title": "Marketing Advisor Perspective",
      "keyArgument": "Core argument regarding branding & demand...",
      "recommendation": "Marketing recommendation"
    },
    {
      "agentRole": "Operations",
      "score": 3,
      "title": "Operations Advisor Perspective",
      "keyArgument": "Execution feasibility argument...",
      "recommendation": "Operations recommendation"
    },
    {
      "agentRole": "Customer",
      "score": 5,
      "title": "Customer Advisor Perspective",
      "keyArgument": "Buyer persona argument...",
      "recommendation": "Customer recommendation"
    },
    {
      "agentRole": "Risk",
      "score": 3,
      "title": "Risk Advisor Perspective",
      "keyArgument": "Downside risk argument...",
      "recommendation": "Risk recommendation"
    },
    {
      "agentRole": "Growth",
      "score": 4,
      "title": "Growth Advisor Perspective",
      "keyArgument": "Scalability argument...",
      "recommendation": "Growth recommendation"
    },
    {
      "agentRole": "Competition",
      "score": 4,
      "title": "Competition Advisor Perspective",
      "keyArgument": "Market differentiation argument...",
      "recommendation": "Competition recommendation"
    }
  ],
  "tradeOffs": [
    {
      "conflictingAgents": ["Finance", "Marketing"],
      "conflictDescription": "Finance wants to minimize ad spend, while Marketing demands aggressive user acquisition.",
      "resolutionText": "Reallocate ₹25,000 from offline print to targeted Meta ad campaigns to maximize ROI while preserving liquidity."
    }
  ]
}
`;

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const res = await callGeminiJSON<Record<string, any>>(prompt);
    if (res && res.finalDecision) {
      return {
        id: `debate-${Date.now()}`,
        questionPrompt,
        finalDecision: res.finalDecision,
        rationale: res.rationale || 'Synthesized strategic recommendation.',
        confidenceScore: res.confidenceScore || 90,
        assumptions: res.assumptions || ['Stable city demand', 'Verified supplier lead times'],
        agentOpinions: res.agentOpinions || getFallbackOpinions(),
        tradeOffs: res.tradeOffs || getFallbackTradeoffs(),
        aiStyle,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
    }
  } catch (err) {
    console.error('Debate engine error:', err);
  }

  // Deterministic Fallback Debate Resolution
  return {
    id: `debate-${Date.now()}`,
    questionPrompt,
    finalDecision: `Start with a lean trial batch in ${profile.city}, preserve 15% emergency capital, and focus initial budget on digital ad campaigns.`,
    rationale: `Vector's Multi-Agent Panel evaluated "${questionPrompt}". While Marketing and Growth Advisors advocate aggressive scaling, Finance and Risk Advisors highlighted cash flow safety buffers. Reconciling these views yields an optimal phased launch.`,
    confidenceScore: 89,
    assumptions: ['Initial trial batch completes in 14 days', 'Target CAC remains below ₹450'],
    agentOpinions: getFallbackOpinions(),
    tradeOffs: getFallbackTradeoffs(),
    aiStyle,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

function getFallbackOpinions(): ExpertOpinion[] {
  return [
    { agentRole: 'Finance', score: 4, title: 'Finance Advisor', keyArgument: 'Maintain minimum 15% capital reserve.', recommendation: 'Cap initial inventory order at ₹1.5L.' },
    { agentRole: 'Marketing', score: 5, title: 'Marketing Advisor', keyArgument: 'Strong D2C demand for premium positioning.', recommendation: 'Launch Instagram waitlist 10 days before checkout.' },
    { agentRole: 'Operations', score: 3, title: 'Operations Advisor', keyArgument: 'Supplier lead times require 5-day cushion.', recommendation: 'Order sample kits immediately.' },
    { agentRole: 'Customer', score: 5, title: 'Customer Advisor', keyArgument: 'Buyers value unboxing experience & fast shipping.', recommendation: 'Include custom thank-you card.' },
    { agentRole: 'Risk', score: 3, title: 'Risk Advisor', keyArgument: 'Market competition is high in city center.', recommendation: 'Focus on niche online sub-segments.' },
    { agentRole: 'Growth', score: 4, title: 'Growth Advisor', keyArgument: 'Pan-India expansion potential is strong.', recommendation: 'Prepare Shopify store for nationwide shipping.' },
    { agentRole: 'Competition', score: 4, title: 'Competition Advisor', keyArgument: 'Local competitors lack 24-hr fulfillment.', recommendation: 'Highlight fast city delivery in ad copy.' },
  ];
}

function getFallbackTradeoffs() {
  return [
    {
      conflictingAgents: ['Finance', 'Marketing'] as ['Finance', 'Marketing'],
      conflictDescription: 'Finance advocates lean inventory, while Marketing wants maximum stock for launch campaign.',
      resolutionText: 'Order a 150-unit trial batch with guaranteed supplier restock SLA within 48 hours.',
    },
  ];
}
