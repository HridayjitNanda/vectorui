import { NextResponse } from 'next/server';
import { transformAnswersToProfile } from '@/lib/ai/profileTransformer';
import { generateFullReport } from '@/lib/ai/orchestrator';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { businessType = 'Streetwear Clothing Brand', answers = {} } = body;

    // 1. Transform raw answers into standardized Business Profile
    const profile = transformAnswersToProfile(businessType, answers);

    // 2. Run Orchestrator across specialized AI agents
    const reportData = await generateFullReport(profile);

    return NextResponse.json({
      success: true,
      profile,
      reportData,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to generate report';
    console.error('Error generating report:', error);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
