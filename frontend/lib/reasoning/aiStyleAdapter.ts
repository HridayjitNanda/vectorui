import { AIAdvisoryStyle } from './types';

export function getStyleToneInstruction(style: AIAdvisoryStyle): string {
  switch (style) {
    case 'Aggressive Growth Partner':
      return 'Adopt an ambitious, high-energy, growth-obsessed tone. Emphasize speed to market, aggressive scaling, and rapid customer acquisition.';
    case 'Conservative Consultant':
      return 'Adopt a cautious, risk-mitigated, capital-preservation tone. Emphasize downside protection, lean burn rates, and financial safety buffers.';
    case 'Creative Brand Partner':
      return 'Adopt an inspiring, brand-first, customer-experience-focused tone. Emphasize emotional storytelling, premium unboxing, and viral organic reach.';
    case 'Strategic Advisor':
    default:
      return 'Adopt a balanced, analytical, objective executive tone. Weigh financial sustainability alongside operational feasibility and growth opportunity.';
  }
}
