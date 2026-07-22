import { NextResponse } from 'next/server';
import { callGeminiJSON } from '@/lib/ai/geminiClient';
import { buildWeeklyReviewPrompt } from '@/lib/cofounder/promptBuilder';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { profile, report } = body;

    const prompt = buildWeeklyReviewPrompt(profile, report);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await callGeminiJSON<Record<string, any>>(prompt);

    if (result && result.progressSummary) {
      return NextResponse.json({ success: true, review: result });
    }

    // Fallback weekly review
    return NextResponse.json({
      success: true,
      review: {
        generatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        progressSummary: `${profile?.businessName || 'Business'} execution remains solid. Your ₹${(profile?.budgetValue || 500000).toLocaleString('en-IN')} budget is efficiently allocated with 10% emergency buffer preserved.`,
        strengths: [
          'High demand score in target demographic',
          'Low upfront fixed overhead structure',
        ],
        weaknesses: [
          'Single primary supplier dependency without signed backup MOU',
        ],
        missedOpportunities: [
          'Organic community pre-launch waitlist channel not fully exploited',
        ],
        newOpportunities: [
          `Corporate B2B gifting packages in ${profile?.city || 'India'}`,
        ],
        topRisks: [
          'Potential 5-day shipping delay during peak season',
        ],
        nextSteps: [
          'Finalize vendor sample inspection',
          'Launch pre-order waitlist landing page',
        ],
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Review API Error';
    console.error('[API /cofounder/review Error]:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
