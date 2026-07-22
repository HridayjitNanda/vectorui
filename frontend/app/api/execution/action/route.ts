import { NextResponse } from 'next/server';
import { generateBusinessDocument } from '@/lib/execution/documentGenerator';
import { generateOutreachEmail } from '@/lib/execution/emailGenerator';
import { generateBrandIdentityKit } from '@/lib/execution/brandingStudio';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { actionId, actionCategory, title, profile, report } = body;

    if (!profile) {
      return NextResponse.json({ success: false, error: 'Profile required' }, { status: 400 });
    }

    let resultArtifact = '';

    if (actionCategory === 'document' || title.includes('Plan') || title.includes('Pitch')) {
      const doc = await generateBusinessDocument('Business Plan', profile, report);
      resultArtifact = doc.content;
    } else if (actionCategory === 'email' || title.includes('Email')) {
      const email = await generateOutreachEmail('Supplier Inquiry', profile, report);
      resultArtifact = `Subject: ${email.subject}\n\n${email.body}`;
    } else if (actionCategory === 'branding' || title.includes('Brand')) {
      const kit = await generateBrandIdentityKit(profile, report);
      resultArtifact = `Brand Story: ${kit.brandStory}\n\nMission: ${kit.mission}\n\nTaglines:\n- ${kit.taglines.join('\n- ')}`;
    } else {
      resultArtifact = `Executed action "${title}" for ${profile.businessName} in ${profile.city}.`;
    }

    return NextResponse.json({
      success: true,
      actionId,
      resultArtifact,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Action Execution Failed';
    console.error('[API /execution/action Error]:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
