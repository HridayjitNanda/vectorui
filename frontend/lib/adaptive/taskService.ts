/* eslint-disable @typescript-eslint/no-explicit-any */
import { WorkspaceTask, TaskStatus, TeamRole, TeamMember } from './types';

const TASKS_KEY = 'vector_workspace_tasks_v1';

export function matchCategoryToRole(categoryOrTitle: string): TeamRole {
  const lower = categoryOrTitle.toLowerCase();
  if (lower.includes('legal') || lower.includes('gst') || lower.includes('license') || lower.includes('permit')) return 'Legal';
  if (lower.includes('budget') || lower.includes('finance') || lower.includes('accounting') || lower.includes('tax')) return 'Finance';
  if (lower.includes('marketing') || lower.includes('ad') || lower.includes('social') || lower.includes('campaign') || lower.includes('influencer')) return 'Marketing';
  if (lower.includes('supplier') || lower.includes('vendor') || lower.includes('inventory') || lower.includes('shipping') || lower.includes('package') || lower.includes('logistics')) return 'Operations';
  if (lower.includes('design') || lower.includes('brand') || lower.includes('logo') || lower.includes('photo')) return 'Design';
  if (lower.includes('sales') || lower.includes('lead') || lower.includes('customer')) return 'Sales';
  return 'Founder';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function generateTasksFromRoadmap(report?: any, members: TeamMember[] = []): WorkspaceTask[] {
  const tasks: WorkspaceTask[] = [];

  const roadmapData = report?.roadmap || report?.launchPlanner?.data || [
    { week: 'Week 1', title: 'Foundation & Compliance', milestone: 'Legal active', tasks: ['Complete GST registration', 'Order sample batch', 'Setup bank account'] },
    { week: 'Week 2', title: 'Branding & Platform', milestone: 'Storefront ready', tasks: ['Finalize logo & packaging', 'Build Shopify store', 'Catalog photoshoot'] },
    { week: 'Week 3', title: 'Inventory & Operations', milestone: 'Stock delivered', tasks: ['Inspect inventory batch', 'Package in custom boxes', 'Setup delivery APIs'] },
    { week: 'Week 4', title: 'Pre-Launch Marketing', milestone: 'Waitlist built', tasks: ['Launch teaser social page', 'Seed products to creators', 'Setup email flows'] },
    { week: 'Week 5', title: 'Commercial Launch', milestone: 'Public checkout open', tasks: ['Activate paid ads', 'Fulfill pre-orders', 'Collect customer reviews'] },
  ];

  let taskIdx = 1;
  roadmapData.forEach((week: any) => {
    (week.tasks || []).forEach((taskTitle: string) => {
      const suggestedRole = matchCategoryToRole(taskTitle);
      const matchedMember = members.find((m) => m.role === suggestedRole) || members[0];

      tasks.push({
        id: `task-${taskIdx}`,
        title: taskTitle,
        description: `Execution task for ${week.week} (${week.title}). Goal: ${week.milestone}`,
        category: week.title,
        priority: taskIdx <= 3 ? 'P1' : taskIdx <= 7 ? 'P2' : 'P3',
        status: taskIdx <= 2 ? 'In Progress' : taskIdx <= 5 ? 'To Do' : 'Backlog',
        ownerId: matchedMember?.id,
        suggestedRole,
        deadline: `${week.week}`,
        checklist: [
          { id: `c-${taskIdx}-1`, text: 'Initial review and preparation', done: taskIdx <= 2 },
          { id: `c-${taskIdx}-2`, text: 'Execute main task actions', done: false },
        ],
        comments: [
          { id: `cmt-${taskIdx}`, authorName: 'Vector AI', timestamp: 'Just now', text: `Suggested assignment to ${suggestedRole} based on task requirements.` },
        ],
        aiSuggestion: `AI Recommendation: Complete prior to ${week.week} milestone review.`,
        relatedGoal: week.milestone,
      });
      taskIdx++;
    });
  });

  return tasks;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function loadWorkspaceTasks(report?: any, members: TeamMember[] = []): WorkspaceTask[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(TASKS_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }

  const initial = generateTasksFromRoadmap(report, members);
  saveWorkspaceTasks(initial);
  return initial;
}

export function saveWorkspaceTasks(tasks: WorkspaceTask[]): void {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch { /* ignore */ }
}

export function updateTaskStatus(taskId: string, newStatus: TaskStatus): WorkspaceTask[] {
  const current = loadWorkspaceTasks();
  const updated = current.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t));
  saveWorkspaceTasks(updated);
  return updated;
}
