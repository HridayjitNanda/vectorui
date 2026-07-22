import { NextResponse } from 'next/server';
import { generateBrandIdentityKit } from '@/lib/execution/brandingStudio';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { profile, report } = body;

    if (!profile) {
      return NextResponse.json({ success: false, error: 'Profile required' }, { status: 400 });
    }

    const kit = await generateBrandIdentityKit(profile, report);
    return NextResponse.json({ success: true, kit });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Branding Execution Failed';
    console.error('[API /execution/branding Error]:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
