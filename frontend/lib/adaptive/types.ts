/**
 * Adaptive Workspace — Core Types
 */

export type WorkspaceMode = 'solo' | 'team';

export type TeamRole =
  | 'Founder'
  | 'Co-Founder'
  | 'Marketing'
  | 'Finance'
  | 'Operations'
  | 'Design'
  | 'Legal'
  | 'Sales'
  | 'Custom';

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  customRoleTitle?: string;
  email?: string;
  avatar?: string;
  responsibilities: string[];
  assignedTaskCount: number;
}

export type TaskStatus = 'Backlog' | 'To Do' | 'In Progress' | 'Review' | 'Completed';
export type TaskPriority = 'P1' | 'P2' | 'P3';

export interface TaskComment {
  id: string;
  authorName: string;
  timestamp: string;
  text: string;
}

export interface WorkspaceTask {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: TaskPriority;
  status: TaskStatus;
  ownerId?: string; // TeamMember id
  suggestedRole?: TeamRole;
  deadline?: string;
  dependencies?: string[]; // Task IDs
  checklist: Array<{ id: string; text: string; done: boolean }>;
  comments: TaskComment[];
  aiSuggestion?: string;
  relatedGoal?: string;
}

export type MeetingType = 'Weekly Strategy' | 'Sprint Planning' | 'Investor Pitch' | 'Vendor Sync' | 'General';

export interface MeetingItem {
  id: string;
  title: string;
  type: MeetingType;
  date: string;
  time: string;
  attendees: string[]; // Member names
  agenda: string[];
  discussionNotes?: string;
  decisionsMade?: string[];
  actionItems?: Array<{ text: string; ownerName: string }>;
  aiSummary?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'task' | 'deadline' | 'budget' | 'ai' | 'meeting';
  read: boolean;
  actionHref?: string;
}

export interface ActivityItem {
  id: string;
  timestamp: string;
  actorName: string;
  actionText: string;
  type: 'task' | 'budget' | 'decision' | 'meeting' | 'system';
}
