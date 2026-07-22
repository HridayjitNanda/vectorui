import { BusinessProfile, PDFExportData, PresentationExportData } from './types';
import type { BusinessReportData } from '@/lib/results/reportGenerator';

export function formatForPDF(
  profile: BusinessProfile,
  report: BusinessReportData
): PDFExportData {
  return {
    title: `Vector Business Plan — ${report.businessName}`,
    generatedAt: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    profile,
    sections: [
      {
        title: '1. Executive Summary',
        summary: report.summary.goal,
        details: report.summary,
      },
      {
        title: '2. Market Research & Demand',
        summary: `Demand Score: ${report.marketResearch.demandScore}/100 | Growth: ${report.marketResearch.growthTrend}`,
        details: report.marketResearch,
      },
      {
        title: '3. Location & Logistics Intelligence',
        summary: report.locationIntel.isOffline ? 'Top 3 Commercial Hubs' : 'E-Commerce Fulfillment & Shipping Zones',
        details: report.locationIntel,
      },
      {
        title: '4. Vetted Suppliers',
        summary: `${report.suppliers.length} prescreened suppliers identified`,
        details: report.suppliers,
      },
      {
        title: '5. Budget Allocation Breakdown',
        summary: `Total Budget: ${report.budgetFormatted}`,
        details: report.budgetItems,
      },
      {
        title: '6. Competition Analysis',
        summary: report.competition.biggestOpportunity,
        details: report.competition,
      },
      {
        title: '7. Risk Matrix & Mitigation',
        summary: `${report.risks.length} key operational risks evaluated`,
        details: report.risks,
      },
      {
        title: '8. 5-Week Launch Roadmap',
        summary: 'Week-by-week execution path',
        details: report.roadmap,
      },
      {
        title: '9. AI Recommendations',
        summary: 'Top strategic action items',
        details: report.recommendations,
      },
      {
        title: '10. Co-Founder Advisory',
        summary: report.ifIWereYou,
        details: { note: report.ifIWereYou },
      },
    ],
  };
}

export function formatForPresentation(
  profile: BusinessProfile,
  report: BusinessReportData
): PresentationExportData {
  return {
    deckTitle: `${report.businessName} — Pitch & Strategy Deck`,
    subtitle: `AI Strategy Plan for ${profile.location}`,
    slides: [
      {
        slideNumber: 1,
        title: report.businessName,
        subtitle: 'Executive Strategy & Business Plan',
        bullets: [
          `Target Market: ${report.summary.targetAudience}`,
          `Business Model: ${report.summary.businessModel}`,
          `Budget: ${report.budgetFormatted}`,
        ],
        keyTakeaway: report.summary.usp,
      },
      {
        slideNumber: 2,
        title: 'Market Opportunity',
        subtitle: 'Demand & Growth Trajectory',
        bullets: [
          `Demand Score: ${report.marketResearch.demandScore}/100`,
          `Growth Trend: ${report.marketResearch.growthTrend}`,
          `Target Reach: ${report.marketResearch.targetCustomerSize}`,
        ],
        keyTakeaway: report.marketResearch.industryOutlook,
      },
      {
        slideNumber: 3,
        title: 'Competitive Edge',
        subtitle: 'Market Gap & Differentiation',
        bullets: [
          report.competition.biggestOpportunity,
          `Competitor Complaints: ${report.competition.competitors[0]?.complaints || 'Fulfillment delays'}`,
        ],
        keyTakeaway: 'Differentiate on speed & unboxing presentation.',
      },
      {
        slideNumber: 4,
        title: 'Budget Allocation',
        subtitle: `Capital Deployment (${report.budgetFormatted})`,
        bullets: report.budgetItems.slice(0, 4).map((b) => `${b.category}: ${b.amount} (${b.percentage}%)`),
        keyTakeaway: report.budgetReasoning,
      },
      {
        slideNumber: 5,
        title: 'Launch Roadmap',
        subtitle: '5-Week Sequential Sprint',
        bullets: report.roadmap.map((r) => `${r.week}: ${r.milestone}`),
        keyTakeaway: 'Achieve live launch & initial sales by Week 5.',
      },
    ],
  };
}
