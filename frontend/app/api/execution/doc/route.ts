import { NextResponse } from 'next/server';
import { generateBusinessDocument } from '@/lib/execution/documentGenerator';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { docType = 'Business Plan', profile, report } = body;

    if (!profile) {
      return NextResponse.json({ success: false, error: 'Profile required' }, { status: 400 });
    }

    const doc = await generateBusinessDocument(docType, profile, report);
    return NextResponse.json({ success: true, doc });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Doc Execution Failed';
    console.error('[API /execution/doc Error]:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
