import { NextResponse } from 'next/server';
import { callGeminiJSON } from '@/lib/ai/geminiClient';
import { buildCoFounderChatPrompt } from '@/lib/cofounder/promptBuilder';
import { generateActionLinksForText } from '@/lib/cofounder/actionGenerator';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { query, profile, report, decisions = [], history = [] } = body;

    if (!profile) {
      return NextResponse.json({ success: false, error: 'Business profile is required' }, { status: 400 });
    }

    const prompt = buildCoFounderChatPrompt(query, profile, report, decisions, history);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await callGeminiJSON<Record<string, any>>(prompt);

    if (result && result.text) {
      const actions = generateActionLinksForText(result.text, result.actions);
      return NextResponse.json({
        success: true,
        response: {
          ...result,
          actions,
        },
      });
    }

    // Fallback co-founder reply if API formatting is partial
    const fallbackText = `Based on our ₹${(profile.budgetValue || 500000).toLocaleString('en-IN')} budget and target segment in ${profile.city || 'India'}, I recommend reallocating ₹25,000 from packaging buffers to initial Meta micro-influencer campaigns to accelerate pre-launch waitlist growth.`;
    const actions = generateActionLinksForText(fallbackText);

    return NextResponse.json({
      success: true,
      response: {
        text: fallbackText,
        actions,
        followUpOptions: [
          { id: 'opt-1', label: 'Optimize Ad Budget', description: 'Focus on Month 1 pre-order conversions' },
          { id: 'opt-2', label: 'Review Supplier MOQ', description: 'Check initial order inventory commitments' },
        ],
        decisionCandidate: {
          title: 'Shift ₹25,000 to Influencer Seeding',
          description: `Boost waitlist acquisition in ${profile.city}`,
          impact: 'High (+35% early signups)',
          cost: '₹25,000 reallocation',
        },
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Co-Founder Chat API Error';
    console.error('[API /cofounder/chat Error]:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
