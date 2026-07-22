import { EmailType, GeneratedEmail } from './types';
import { NormalizedProfile } from '../vde/types';
import { callGeminiJSON } from '@/lib/ai/geminiClient';

const EMAILS_KEY = 'vector_execution_emails_v1';

export function loadGeneratedEmails(): GeneratedEmail[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(EMAILS_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return [];
}

export function saveGeneratedEmail(email: GeneratedEmail): GeneratedEmail[] {
  const current = loadGeneratedEmails();
  const updated = [email, ...current];
  try {
    localStorage.setItem(EMAILS_KEY, JSON.stringify(updated));
  } catch { /* ignore */ }
  return updated;
}

export async function generateOutreachEmail(
  emailType: EmailType,
  profile: NormalizedProfile,
  report?: unknown
): Promise<GeneratedEmail> {
  const prompt = `
Role: Professional Business Outreach & Communications Specialist.
Task: Write a highly persuasive, formal email draft for:
Email Category: ${emailType}
Business Name: ${profile.businessName}
Type: ${profile.businessType}
City: ${profile.city}
Budget: ${profile.budgetFormatted}

Return JSON strictly matching this schema:
{
  "subject": "Compelling subject line",
  "recipientRole": "Primary recipient description (e.g., Supplier Procurement Manager / Seed Investor)",
  "body": "Formal professional email body with placeholders like [Recipient Name]...",
  "variables": {
    "BusinessName": "${profile.businessName}",
    "Location": "${profile.city}"
  }
}
`;

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const res = await callGeminiJSON<Record<string, any>>(prompt);
    if (res && res.subject && res.body) {
      const email: GeneratedEmail = {
        id: `email-${Date.now()}`,
        type: emailType,
        recipientRole: res.recipientRole || 'Target Recipient',
        subject: res.subject,
        body: res.body,
        variables: res.variables || {},
      };
      saveGeneratedEmail(email);
      return email;
    }
  } catch (err) {
    console.error('Email generation error:', err);
  }

  // Fallback Email
  const fallbackEmail: GeneratedEmail = {
    id: `email-${Date.now()}`,
    type: emailType,
    recipientRole: 'Procurement / Partnership Manager',
    subject: `Partnership Inquiry: ${profile.businessName} Procurement in ${profile.city}`,
    body: `Dear [Name],\n\nI am writing to inquire about vendor pricing and sample order availability for ${profile.businessName}, an upcoming ${profile.businessType} based in ${profile.city}.\n\nWe are looking to place an initial trial batch of 100-250 units and would appreciate receiving your product catalog, minimum order quantity (MOQ) terms, and estimated shipping turnaround times.\n\nLooking forward to exploring a long-term commercial partnership.\n\nBest regards,\nFounder & Director\n${profile.businessName}`,
    variables: { BusinessName: profile.businessName, City: profile.city },
  };

  saveGeneratedEmail(fallbackEmail);
  return fallbackEmail;
}
