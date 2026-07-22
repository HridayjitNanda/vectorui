import { NextResponse } from 'next/server';
import { generateOutreachEmail } from '@/lib/execution/emailGenerator';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { emailType = 'Supplier Inquiry', profile, report } = body;

    if (!profile) {
      return NextResponse.json({ success: false, error: 'Profile required' }, { status: 400 });
    }

    const email = await generateOutreachEmail(emailType, profile, report);
    return NextResponse.json({ success: true, email });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Email Execution Failed';
    console.error('[API /execution/email Error]:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
