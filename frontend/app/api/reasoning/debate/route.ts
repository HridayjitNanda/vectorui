import { NextResponse } from 'next/server';
import { runMultiAgentDebate } from '@/lib/reasoning/debateEngine';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { questionPrompt, profile, aiStyle = 'Strategic Advisor' } = body;

    if (!questionPrompt || !profile) {
      return NextResponse.json({ success: false, error: 'Question prompt and profile required' }, { status: 400 });
    }

    const debate = await runMultiAgentDebate(questionPrompt, profile, aiStyle);
    return NextResponse.json({ success: true, debate });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Multi-agent debate failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
