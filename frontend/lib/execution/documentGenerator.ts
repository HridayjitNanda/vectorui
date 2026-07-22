import { DocumentType, GeneratedDoc } from './types';
import { NormalizedProfile } from '../vde/types';
import { callGeminiJSON } from '@/lib/ai/geminiClient';

const DOCS_KEY = 'vector_execution_docs_v1';

export function loadGeneratedDocs(): GeneratedDoc[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(DOCS_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return [];
}

export function saveGeneratedDoc(doc: GeneratedDoc): GeneratedDoc[] {
  const current = loadGeneratedDocs();
  const updated = [doc, ...current];
  try {
    localStorage.setItem(DOCS_KEY, JSON.stringify(updated));
  } catch { /* ignore */ }
  return updated;
}

export async function generateBusinessDocument(
  docType: DocumentType,
  profile: NormalizedProfile,
  report?: unknown
): Promise<GeneratedDoc> {
  const prompt = `
Role: Senior Business Writer & Corporate Attorney.
Task: Write a complete, professional, highly detailed ${docType} for:
Business Name: ${profile.businessName}
Type: ${profile.businessType}
City: ${profile.city}
Budget: ${profile.budgetFormatted}
Target Audience: ${profile.targetAudience}

Return JSON strictly matching this schema:
{
  "title": "${docType} - ${profile.businessName}",
  "content": "Full markdown text of the document containing headers (#, ##), bullet points, financial estimates, and formal sections..."
}
`;

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const res = await callGeminiJSON<Record<string, any>>(prompt);
    if (res && res.content) {
      const doc: GeneratedDoc = {
        id: `doc-${Date.now()}`,
        title: res.title || `${docType} - ${profile.businessName}`,
        type: docType,
        content: res.content,
        generatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        format: 'markdown',
      };
      saveGeneratedDoc(doc);
      return doc;
    }
  } catch (err) {
    console.error('Document generation error:', err);
  }

  // Fallback Document
  const fallbackDoc: GeneratedDoc = {
    id: `doc-${Date.now()}`,
    title: `${docType} - ${profile.businessName}`,
    type: docType,
    content: `# ${docType}\n\n**Business Name:** ${profile.businessName}\n**Location:** ${profile.city}\n**Budget:** ${profile.budgetFormatted}\n\n## Executive Summary\n${profile.businessName} is a high-growth ${profile.businessType} targeting ${profile.targetAudience} in ${profile.city}.\n\n## Financial & Operational Structure\n- Total Capital: ${profile.budgetFormatted}\n- Target Launch Timeline: ${profile.timeline}\n- Business Model: ${profile.businessModel}\n\n## Action Directives\n1. Secure vendor MOQ agreements\n2. Complete GST and legal business registration\n3. Launch pre-order waitlist campaign`,
    generatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    format: 'markdown',
  };

  saveGeneratedDoc(fallbackDoc);
  return fallbackDoc;
}
