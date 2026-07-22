import { NotificationItem, ActivityItem } from './types';

const NOTIFICATIONS_KEY = 'vector_workspace_notifications_v1';
const ACTIVITIES_KEY = 'vector_workspace_activities_v1';

export function loadNotifications(): NotificationItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(NOTIFICATIONS_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }

  return [
    {
      id: 'notif-1',
      title: 'Task Assigned',
      message: 'Complete GST Registration assigned to Legal / Finance Lead',
      timestamp: '10m ago',
      type: 'task',
      read: false,
      actionHref: '/workspace/tasks',
    },
    {
      id: 'notif-2',
      title: 'AI Proactive Alert',
      message: 'Lean budget reserve warning: 10% emergency buffer unallocated',
      timestamp: '1h ago',
      type: 'ai',
      read: false,
      actionHref: '/workspace/budget',
    },
    {
      id: 'notif-3',
      title: 'Roadmap Milestone Near',
      message: 'Week 1 Foundation & Compliance deadline approaching',
      timestamp: '3h ago',
      type: 'deadline',
      read: true,
      actionHref: '/workspace/roadmap',
    },
  ];
}

export function saveNotifications(items: NotificationItem[]): void {
  try {
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(items));
  } catch { /* ignore */ }
}

export function markNotificationsAsRead(): NotificationItem[] {
  const current = loadNotifications();
  const updated = current.map((n) => ({ ...n, read: true }));
  saveNotifications(updated);
  return updated;
}

export function loadActivityFeed(): ActivityItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(ACTIVITIES_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }

  return [
    { id: 'act-1', timestamp: '5m ago', actorName: 'Vector AI', actionText: 'Recomputed 6 VDE modules for updated budget', type: 'system' },
    { id: 'act-2', timestamp: '30m ago', actorName: 'Founder', actionText: 'Adopted Balanced Strategy Path', type: 'decision' },
    { id: 'act-3', timestamp: '2h ago', actorName: 'Marketing Lead', actionText: 'Moved "Launch teaser page" to In Progress', type: 'task' },
    { id: 'act-4', timestamp: '4h ago', actorName: 'Finance', actionText: 'Updated budget allocation sliders', type: 'budget' },
  ];
}

export function logActivity(actorName: string, actionText: string, type: ActivityItem['type']): ActivityItem[] {
  const current = loadActivityFeed();
  const newItem: ActivityItem = {
    id: `act-${Date.now()}`,
    timestamp: 'Just now',
    actorName,
    actionText,
    type,
  };
  const updated = [newItem, ...current];
  try {
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(updated));
  } catch { /* ignore */ }
  return updated;
}
