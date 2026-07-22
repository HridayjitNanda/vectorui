import { NextResponse } from 'next/server';
import { logTimelineEvent } from '@/lib/memory/timelineService';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, category = 'system', description, metadata } = body;

    if (!title || !description) {
      return NextResponse.json({ success: false, error: 'Title and description required' }, { status: 400 });
    }

    const updatedTimeline = logTimelineEvent(title, category, description, metadata);
    return NextResponse.json({ success: true, timeline: updatedTimeline });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Event logging failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
