import { NextResponse } from 'next/server';
import { forgetUserPreference, deleteDecisionRecord, resetAllMemory } from '@/lib/memory/preferenceEngine';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, targetId } = body;

    if (action === 'forget_preference' && targetId) {
      const updated = forgetUserPreference(targetId);
      return NextResponse.json({ success: true, preferences: updated });
    }

    if (action === 'delete_decision' && targetId) {
      const updated = deleteDecisionRecord(targetId);
      return NextResponse.json({ success: true, decisions: updated });
    }

    if (action === 'reset_all') {
      resetAllMemory();
      return NextResponse.json({ success: true, message: 'Memory reset complete' });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Memory operation failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
