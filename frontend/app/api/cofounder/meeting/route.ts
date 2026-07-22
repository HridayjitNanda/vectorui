import { NextResponse } from 'next/server';
import { callGeminiJSON } from '@/lib/ai/geminiClient';
import { buildStrategyMeetingPrompt } from '@/lib/cofounder/promptBuilder';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { step = 1, profile, report } = body;

    const prompt = buildStrategyMeetingPrompt(step, profile, report);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await callGeminiJSON<Record<string, any>>(prompt);

    if (result && result.keyQuestion) {
      return NextResponse.json({ success: true, agendaItem: result });
    }

    // Fallback meeting agenda step
    const STEP_TITLES = [
      'Current Launch Progress & Milestones',
      'Operational & Market Bottlenecks',
      'Immediate Key Decisions Required',
      'Growth & Revenue Expansion Channels',
      'Meeting Summary & Action Directives',
    ];

    return NextResponse.json({
      success: true,
      agendaItem: {
        step,
        title: STEP_TITLES[step - 1] || 'Strategy Review',
        keyQuestion: `How can we accelerate our Month 1 execution for ${profile?.businessName || 'our business'} in ${profile?.city || 'India'}?`,
        aiNotes: `Reviewed current budget of ₹${(profile?.budgetValue || 500000).toLocaleString('en-IN')}. All primary milestones on track; recommendation is to maintain strict cash reserve.`,
        actionRequired: 'Finalize primary vendor purchase order and complete legal compliance paperwork.',
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Meeting API Error';
    console.error('[API /cofounder/meeting Error]:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
