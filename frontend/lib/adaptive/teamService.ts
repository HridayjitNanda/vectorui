import { TeamMember, TeamRole } from './types';

const TEAM_KEY = 'vector_workspace_team_v1';

export const DEFAULT_ROLES: Array<{ role: TeamRole; responsibilities: string[] }> = [
  { role: 'Founder', responsibilities: ['Overall Business Strategy', 'Key Partnerships', 'Investor Relations'] },
  { role: 'Co-Founder', responsibilities: ['Core Operations', 'Product Quality', 'Strategic Alignment'] },
  { role: 'Marketing', responsibilities: ['Social Media Ads', 'Influencer Seeding', 'Pre-Launch Campaigns'] },
  { role: 'Finance', responsibilities: ['Budget Allocation', 'Cash Flow Monitoring', 'Tax & Compliance'] },
  { role: 'Operations', responsibilities: ['Supplier Procurement', 'Packaging & QC', 'Fulfillment Logistics'] },
  { role: 'Design', responsibilities: ['Brand Identity', 'Storefront UI/UX', 'Product Packaging Visuals'] },
  { role: 'Legal', responsibilities: ['GST & License Filing', 'Trademark Registration', 'Vendor Contracts'] },
  { role: 'Sales', responsibilities: ['B2B Outreach', 'Customer Acquisition', 'Lead Conversion'] },
];

export function loadTeamMembers(): TeamMember[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(TEAM_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }

  // Default initial team members
  return [
    {
      id: 'mem-1',
      name: 'Founder (You)',
      role: 'Founder',
      responsibilities: ['Business Strategy', 'Capital Allocation'],
      assignedTaskCount: 3,
    },
  ];
}

export function saveTeamMembers(members: TeamMember[]): void {
  try {
    localStorage.setItem(TEAM_KEY, JSON.stringify(members));
  } catch { /* ignore */ }
}

export function addTeamMember(name: string, role: TeamRole, email?: string): TeamMember[] {
  const current = loadTeamMembers();
  const roleInfo = DEFAULT_ROLES.find((r) => r.role === role);
  const newMember: TeamMember = {
    id: `mem-${Date.now()}`,
    name,
    role,
    email,
    responsibilities: roleInfo ? roleInfo.responsibilities : ['General Execution'],
    assignedTaskCount: 0,
  };
  const updated = [...current, newMember];
  saveTeamMembers(updated);
  return updated;
}
