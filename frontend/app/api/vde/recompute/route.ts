import { NextResponse } from 'next/server';
import { normalizeProfile, recomputeVDEPipeline } from '@/lib/vde/engine';
import { buildChangeLogEntries } from '@/lib/vde/changeTracker';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { existingReport, businessType = 'Streetwear Clothing Brand', answers = {}, changedFields = ['budgetValue'] } = body;

    const newProfile = normalizeProfile(businessType, answers);
    const changeLogs = buildChangeLogEntries(existingReport.profile, newProfile, changedFields);

    const updatedReport = await recomputeVDEPipeline(existingReport, newProfile, changedFields);

    return NextResponse.json({
      success: true,
      report: updatedReport,
      changeLogs,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'VDE Recompute Failure';
    console.error('[API /vde/recompute Error]:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
