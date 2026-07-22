/**
 * AI Actions & Execution Engine — Core Types
 */

export type ActionCategory =
  | 'document'
  | 'email'
  | 'branding'
  | 'marketing'
  | 'operations'
  | 'legal'
  | 'finance';

export type ActionPriority = 'High' | 'Medium' | 'Low';
export type ActionStatus = 'Pending' | 'Executing' | 'Completed' | 'Dismissed';

export interface AIActionItem {
  id: string;
  title: string;
  description: string;
  category: ActionCategory;
  priority: ActionPriority;
  estimatedTime: string;
  impact: string;
  difficulty: 'Easy' | 'Moderate' | 'Complex';
  status: ActionStatus;
  resultArtifact?: string;
  actionType: 'Generate' | 'Schedule' | 'Export' | 'Analyze' | 'Execute';
}

export type DocumentType =
  | 'Business Plan'
  | 'Pitch Deck'
  | 'Investment Memo'
  | 'Financial Forecast'
  | 'Supplier Comparison'
  | 'Risk Report'
  | 'Launch Checklist'
  | 'NDA Agreement'
  | 'Service Agreement';

export interface GeneratedDoc {
  id: string;
  title: string;
  type: DocumentType;
  content: string; // Markdown text
  generatedAt: string;
  format: 'markdown' | 'pdf' | 'docx';
}

export type EmailType =
  | 'Supplier Inquiry'
  | 'Investor Intro'
  | 'Manufacturer Request'
  | 'Influencer Seeding'
  | 'Legal Inquiry'
  | 'Customer Welcome';

export interface GeneratedEmail {
  id: string;
  type: EmailType;
  recipientRole: string;
  subject: string;
  body: string;
  variables: Record<string, string>;
}

export interface BrandingKit {
  brandName: string;
  brandStory: string;
  mission: string;
  vision: string;
  taglines: string[];
  toneOfVoice: string;
  logoBrief: string;
  packagingIdeas: string[];
  colorPalette: Array<{ name: string; hex: string; usage: string }>;
  socialMediaCalendar: Array<{ day: string; platform: string; postTitle: string; caption: string }>;
}

export interface IntegrationCard {
  id: string;
  name: string;
  category: 'Workspace' | 'Finance' | 'E-Commerce' | 'Marketing' | 'Communication';
  description: string;
  icon: string;
  status: 'Connected' | 'Available' | 'Coming Soon';
  popularAction: string;
}
