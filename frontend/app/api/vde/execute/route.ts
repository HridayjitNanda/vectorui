import { NextResponse } from 'next/server';
import { normalizeProfile, executeVDEPipeline } from '@/lib/vde/engine';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { businessType = 'Streetwear Clothing Brand', answers = {} } = body;

    // 1. Normalize answers into unified NormalizedProfile
    const profile = normalizeProfile(businessType, answers);

    // 2. Execute Vector Decision Engine (12 parallel DAG reasoning modules)
    const report = await executeVDEPipeline(profile);

    return NextResponse.json({
      success: true,
      report,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'VDE Execution Failure';
    console.error('[API /vde/execute Error]:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
