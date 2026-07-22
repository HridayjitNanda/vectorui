import { NextResponse } from 'next/server';
import { callGeminiJSON } from '@/lib/ai/geminiClient';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { query, report } = body;

    const prompt = `
You are an expert AI Business Advisor assisting a user with their business setup.

BUSINESS CONTEXT:
- Name: ${report?.businessName || 'Business'}
- Type: ${report?.businessType || 'Startup'}
- Location: ${report?.location || 'India'}
- Budget: ${report?.budgetFormatted || '₹5,00,000'}
- Readiness Score: ${report?.readinessScore || 80}/100

USER QUERY:
"${query}"

Instructions:
Provide actionable, strategic, and concise business advice specifically tailored to this user's business context. Avoid generic boilerplate advice.

Return JSON in this format:
{
  "reply": "Detailed response..."
}
`;

    const result = await callGeminiJSON<{ reply: string }>(prompt);

    if (result && result.reply) {
      return NextResponse.json({ reply: result.reply });
    }

    return NextResponse.json({
      reply: `Based on your budget of ${report?.budgetFormatted || '₹5,00,000'} and location in ${report?.location || 'India'}, I recommend prioritizing high-margin categories and pre-launch customer validation.`,
    });
  } catch (error) {
    console.error('Advisor route error:', error);
    return NextResponse.json({
      reply: 'My recommendation is to allocate 40% of initial working capital to marketing and customer acquisition before locking in bulk inventory commitments.',
    });
  }
}
