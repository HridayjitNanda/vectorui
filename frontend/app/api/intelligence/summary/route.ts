import { NextResponse } from 'next/server';
import { generateMarketReport, generateCompetitorPatterns } from '@/lib/intelligence/marketService';
import { getMapLocationPins, getSupplierComparisonMatrix } from '@/lib/intelligence/locationService';
import { generateFinancialForecast, computeHealthRadarMetrics } from '@/lib/intelligence/financialForecastService';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { profile } = body;

    if (!profile) {
      return NextResponse.json({ success: false, error: 'Profile required' }, { status: 400 });
    }

    const market = generateMarketReport(profile);
    const competitors = generateCompetitorPatterns(profile);
    const pins = getMapLocationPins(profile);
    const suppliers = getSupplierComparisonMatrix(profile);
    const financial = generateFinancialForecast(profile);
    const health = computeHealthRadarMetrics();

    return NextResponse.json({
      success: true,
      data: {
        market,
        competitors,
        pins,
        suppliers,
        financial,
        health,
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Intelligence extraction failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
