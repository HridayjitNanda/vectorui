import { BusinessDNA } from './types';
import { NormalizedProfile } from '../vde/types';

const DNA_KEY = 'vector_business_dna_v1';

export function computeBusinessDNA(profile: NormalizedProfile): BusinessDNA {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(DNA_KEY);
      if (stored) return JSON.parse(stored);
    } catch { /* ignore */ }
  }

  // Derive DNA from normalized business profile
  const isConservative = profile.riskAppetite === 'Low';
  const isAggressive = profile.riskAppetite === 'High';

  const dna: BusinessDNA = {
    qualityFocus: 90,
    riskAppetite: isConservative ? 35 : isAggressive ? 85 : 60,
    growthSpeed: isAggressive ? 88 : 70,
    costSensitivity: profile.budgetValue < 300000 ? 82 : 55,
    innovationLevel: 78,
    customerExperienceFocus: 92,
  };

  saveBusinessDNA(dna);
  return dna;
}

export function saveBusinessDNA(dna: BusinessDNA): void {
  try {
    localStorage.setItem(DNA_KEY, JSON.stringify(dna));
  } catch { /* ignore */ }
}
