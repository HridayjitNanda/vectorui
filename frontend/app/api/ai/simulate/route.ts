import { NextResponse } from 'next/server';
import { transformAnswersToProfile } from '@/lib/ai/profileTransformer';
import { regeneratePartialReport } from '@/lib/ai/orchestrator';
import { getAffectedAgents } from '@/lib/ai/dependencyEngine';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      existingReport,
      businessType = 'Streetwear Clothing Brand',
      answers = {},
      changedFields = ['budget'],
      scenarioTitle,
    } = body;

    // 1. Transform updated answers to new Business Profile
    const newProfile = transformAnswersToProfile(businessType, answers);

    // 2. Identify affected agents
    const affectedAgents = getAffectedAgents(changedFields);

    // 3. Regenerate ONLY affected sections via Orchestrator
    const updatedReport = await regeneratePartialReport(
      existingReport,
      newProfile,
      changedFields
    );

    // 4. Construct Version Diff log explaining What Changed & Why
    const diff = {
      changedFields,
      affectedAgents,
      summary: scenarioTitle
        ? `Scenario "${scenarioTitle}" triggered partial recalculation for ${affectedAgents.length} AI agents.`
        : `Updating ${changedFields.join(', ')} triggered partial recalculation for ${affectedAgents.length} AI agents.`,
      affectedSectionsList: affectedAgents.map((a) => a.toUpperCase()),
    };

    return NextResponse.json({
      success: true,
      profile: newProfile,
      reportData: updatedReport,
      diff,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to simulate scenario';
    console.error('Error simulating scenario:', error);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
