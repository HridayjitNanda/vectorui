import { NormalizedProfile, VDEModuleResult, RiskAnalyzerData } from '../types';
import { buildRiskPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

function computeDynamicRiskAnalysis(profile: NormalizedProfile): RiskAnalyzerData {
  const text = ((profile.industry || profile.businessType || '') + ' ' + profile.businessName).toLowerCase();

  if (/clothing|apparel|garment|d2c|fashion|wear|streetwear|brand|organic apparel|sustainable/i.test(text)) {
    return [
      {
        category: 'Unsold Inventory & Deadstock',
        level: 'High',
        probability: '25%',
        prevention: 'Cap initial fabric batch orders to 50 pieces per style via Surat CMT factory and run pre-order waitlists.',
      },
      {
        category: 'Fabric Quality Fluctuation',
        level: 'Medium',
        probability: '20%',
        prevention: 'Require GOTS certification lab swatches & 240 GSM bio-wash testing before approving Ludhiana bulk mill orders.',
      },
      {
        category: 'Customer Acquisition Cost (CAC) Surge',
        level: 'Medium',
        probability: '30%',
        prevention: 'Diversify ad spend by allocating 40% of acquisition budget to Instagram creator lookbook gifting.',
      },
      {
        category: 'Size Exchange & Return Logistics',
        level: 'Low',
        probability: '15%',
        prevention: 'Provide interactive 3D fit guides and partner with regional 3PLs for fast local exchanges.',
      },
    ];
  }

  if (/cafe|coffee|restaurant|food|bakery|kitchen|bistro|diner|beverage/i.test(text)) {
    return [
      {
        category: 'Daily Perishable Food Wastage',
        level: 'High',
        probability: '25%',
        prevention: 'Enforce strict daily par-level inventory for bakery items and establish net-30 consignment supplier terms.',
      },
      {
        category: 'Commercial Lease Overhead',
        level: 'Medium',
        probability: '20%',
        prevention: 'Structure high-street lease agreements with a 3-month rent-free fit-out period & capping escalation at 5%.',
      },
      {
        category: 'Equipment Breakdown (Espresso Machine)',
        level: 'Medium',
        probability: '15%',
        prevention: 'Include 24/7 onsite AMC (Annual Maintenance Contract) with commercial machine importer.',
      },
      {
        category: 'FSSAI & Health Hygiene Compliance',
        level: 'Low',
        probability: '10%',
        prevention: 'Complete FSSAI licensing and daily food safety logs before commercial opening.',
      },
    ];
  }

  if (/saas|software|tech|app|platform|cloud|digital|ai/i.test(text)) {
    return [
      {
        category: 'High Cloud & LLM API Overrun',
        level: 'High',
        probability: '30%',
        prevention: 'Apply for AWS $10k credits, set auto-scaling hard limits, and cache LLM responses to optimize API cost.',
      },
      {
        category: 'Free-to-Paid Conversion Friction',
        level: 'Medium',
        probability: '25%',
        prevention: 'Design a 14-day trial with clear in-app onboarding milestones and feature paywalls.',
      },
      {
        category: 'Data Privacy & Security Leak',
        level: 'Medium',
        probability: '15%',
        prevention: 'Enforce SOC 2 compliance standards, encrypted PostgreSQL databases, and tenant isolation.',
      },
      {
        category: 'Competitor Feature Parity',
        level: 'Low',
        probability: '20%',
        prevention: 'Focus on 1-click deep integrations and proprietary Indian business domain models.',
      },
    ];
  }

  return [
    {
      category: 'Financial / Cash Flow Burn',
      level: 'High',
      probability: '30%',
      prevention: 'Cap initial inventory/ops spend to 35% of starting capital and hold a 10% cash reserve.',
    },
    {
      category: 'Supplier & Shipping Delays',
      level: 'Medium',
      probability: '20%',
      prevention: 'Pre-qualify 2 regional backup vendors prior to commercial launch.',
    },
    {
      category: 'Customer Acquisition Cost (CAC) Spike',
      level: 'Medium',
      probability: '25%',
      prevention: 'Balance paid Meta/Google ad channels with organic content and referral incentives.',
    },
    {
      category: 'Regulatory & License Compliance',
      level: 'Low',
      probability: '10%',
      prevention: 'Complete GST and required local business registrations prior to selling.',
    },
  ];
}

export async function runRiskAnalyzerModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<RiskAnalyzerData>> {
  const prompt = buildRiskPrompt(profile);
  const fallback = computeDynamicRiskAnalysis(profile);

  return executeVDEModule<RiskAnalyzerData>(
    'riskAnalyzer',
    prompt,
    profile,
    fallback,
    'Risk Analyzer & Mitigation Framework',
    `Risk identification and mitigation guidelines for ${profile.businessName}`
  );
}
