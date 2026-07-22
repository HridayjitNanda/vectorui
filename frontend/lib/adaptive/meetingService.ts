import { MeetingItem, MeetingType } from './types';

const MEETINGS_KEY = 'vector_workspace_meetings_v1';

export function loadWorkspaceMeetings(): MeetingItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(MEETINGS_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }

  return [
    {
      id: 'mtg-1',
      title: 'Weekly Strategy Alignment',
      type: 'Weekly Strategy',
      date: new Date().toLocaleDateString(),
      time: '10:00 AM',
      attendees: ['Founder', 'Marketing', 'Operations'],
      agenda: ['Review Week 1 Milestones', 'Supplier Lead Time Alignment', 'Ad Spend Reallocation'],
      aiSummary: 'Weekly alignment complete. All team members aligned on Month 1 launch checklist.',
      decisionsMade: ['Reallocated ₹25,000 to Meta ad campaigns', 'Confirmed vendor sample delivery date'],
      actionItems: [
        { text: 'Finalize GST bank account setup', ownerName: 'Finance' },
        { text: 'Order sample packaging kits', ownerName: 'Operations' },
      ],
    },
    {
      id: 'mtg-2',
      title: 'Sprint Planning & Task Assignment',
      type: 'Sprint Planning',
      date: new Date(Date.now() + 86400000 * 3).toLocaleDateString(),
      time: '02:00 PM',
      attendees: ['Founder', 'Design', 'Marketing'],
      agenda: ['Shopify Theme Customization', 'Pre-Launch Waitlist Page', 'Influencer Seeding Kit'],
    },
  ];
}

export function saveWorkspaceMeetings(meetings: MeetingItem[]): void {
  try {
    localStorage.setItem(MEETINGS_KEY, JSON.stringify(meetings));
  } catch { /* ignore */ }
}

export function createMeeting(title: string, type: MeetingType, date: string, time: string, attendees: string[], agenda: string[]): MeetingItem[] {
  const current = loadWorkspaceMeetings();
  const newMeeting: MeetingItem = {
    id: `mtg-${Date.now()}`,
    title,
    type,
    date,
    time,
    attendees,
    agenda,
  };
  const updated = [newMeeting, ...current];
  saveWorkspaceMeetings(updated);
  return updated;
}
