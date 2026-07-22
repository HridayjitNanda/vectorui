import { NextResponse } from 'next/server';
import { generatePitchDeckSlides, getMarketSizing } from '@/lib/executionHub/investorPitchService';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { profile, report } = body;

    if (!profile) {
      return NextResponse.json({ success: false, error: 'Profile required' }, { status: 400 });
    }

    const slides = await generatePitchDeckSlides(profile, report);
    const sizing = getMarketSizing(profile);

    return NextResponse.json({
      success: true,
      slides,
      sizing,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Pitch deck generation failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
