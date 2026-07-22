'use client';

import { useState } from 'react';
import { Download, Edit3, User, History, Share2, FileText, Presentation, X, Check } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import type { ReportVersion } from '@/lib/ai/types';
import { formatForPDF, formatForPresentation } from '@/lib/ai/exportFormatter';
import type { BusinessReportData } from '@/lib/results/reportGenerator';

interface ResultsTopNavProps {
  projectName: string;
  onOpenEdit: () => void;
  versions?: ReportVersion[];
  activeVersionId?: string | null;
  onSwitchVersion?: (versionId: string) => void;
  currentReport?: BusinessReportData;
  currentProfile?: import('@/lib/ai/types').BusinessProfile;
}

export default function ResultsTopNav({
  projectName,
  onOpenEdit,
  versions = [],
  activeVersionId,
  onSwitchVersion,
  currentReport,
  currentProfile,
}: ResultsTopNavProps) {
  const [showExportModal, setShowExportModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleExportPDF = () => {
    if (!currentReport || !currentProfile) return;
    const pdfData = formatForPDF(currentProfile, currentReport);
    const jsonStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(pdfData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonStr);
    downloadAnchor.setAttribute('download', `${projectName.replace(/\s+/g, '_')}_Business_Plan.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleExportPresentation = () => {
    if (!currentReport || !currentProfile) return;
    const deckData = formatForPresentation(currentProfile, currentReport);
    const jsonStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(deckData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonStr);
    downloadAnchor.setAttribute('download', `${projectName.replace(/\s+/g, '_')}_Pitch_Deck.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-brand-offwhite/90 backdrop-blur-md border-b border-gray-200/70 py-3 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Logo & Project Name */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-coral flex items-center justify-center shadow-coral">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M3 4L10 16L17 4"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="10" cy="10" r="2.5" fill="white" />
                </svg>
              </div>
              <span className="font-heading font-extrabold text-brand-blue text-lg hidden sm:inline">
                Vector
              </span>
            </Link>

            <div className="h-5 w-px bg-gray-300 hidden sm:block" />

            <div className="flex items-center gap-2">
              <span className="text-xs bg-brand-yellow/30 text-yellow-800 font-heading font-semibold px-2.5 py-0.5 rounded-full">
                Report
              </span>
              <h1 className="font-heading font-bold text-sm sm:text-base text-brand-blue truncate max-w-[140px] sm:max-w-xs">
                {projectName}
              </h1>
            </div>

            {/* Version History Selector */}
            {versions.length > 0 && onSwitchVersion && (
              <div className="hidden md:flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1 rounded-xl shadow-soft">
                <History size={14} className="text-brand-coral" />
                <select
                  value={activeVersionId || ''}
                  onChange={(e) => onSwitchVersion(e.target.value)}
                  className="bg-transparent font-heading font-bold text-xs text-brand-blue focus:outline-none cursor-pointer"
                >
                  {versions.map((v) => (
                    <option key={v.versionId} value={v.versionId}>
                      v{v.versionNumber} ({v.trigger === 'initial' ? 'Initial' : v.trigger === 'what-if' ? 'What-If' : 'Edited'}) — {v.timestamp}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={onOpenEdit}
              className="text-xs py-2 px-3 flex items-center gap-1.5"
            >
              <Edit3 size={14} />
              <span>Edit Parameters</span>
            </Button>

            <button
              type="button"
              onClick={() => setShowExportModal(true)}
              className="px-3.5 py-2 rounded-xl border border-brand-coral/30 text-xs font-heading font-bold text-brand-coral bg-brand-coral/10 hover:bg-brand-coral hover:text-white transition-all cursor-pointer flex items-center gap-1.5 shadow-soft"
            >
              <Download size={14} />
              <span className="hidden md:inline">Export Strategy</span>
            </button>

            <div className="w-8 h-8 rounded-full bg-brand-blue text-white font-heading font-bold text-xs flex items-center justify-center shadow-sm ml-1">
              <User size={16} />
            </div>
          </div>
        </div>
      </header>

      {/* Export Options Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-blue/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-card relative border border-white">
            <button
              type="button"
              onClick={() => setShowExportModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>

            <h3 className="font-heading font-extrabold text-xl text-brand-blue mb-1">
              Export Business Strategy
            </h3>
            <p className="font-body text-xs text-text-muted mb-6">
              Choose your preferred export format for investors, team, or bank proposals.
            </p>

            <div className="space-y-3 mb-6">
              <button
                type="button"
                onClick={handleExportPDF}
                className="w-full p-4 rounded-2xl border border-gray-100 hover:border-brand-coral/40 bg-brand-offwhite/60 hover:bg-brand-coral/5 transition-all text-left flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-brand-blue group-hover:text-brand-coral transition-colors">
                      Export Full Plan (PDF Schema)
                    </h4>
                    <p className="text-xs font-body text-text-muted">
                      Complete 10-section report JSON ready for PDF print
                    </p>
                  </div>
                </div>
                <Download size={18} className="text-gray-400 group-hover:text-brand-coral" />
              </button>

              <button
                type="button"
                onClick={handleExportPresentation}
                className="w-full p-4 rounded-2xl border border-gray-100 hover:border-brand-coral/40 bg-brand-offwhite/60 hover:bg-brand-coral/5 transition-all text-left flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Presentation size={20} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-brand-blue group-hover:text-brand-coral transition-colors">
                      Export Pitch Deck (5 Slides)
                    </h4>
                    <p className="text-xs font-body text-text-muted">
                      Key takeaways formatted for slide presentations
                    </p>
                  </div>
                </div>
                <Download size={18} className="text-gray-400 group-hover:text-brand-coral" />
              </button>

              <button
                type="button"
                onClick={handleCopyShareLink}
                className="w-full p-4 rounded-2xl border border-gray-100 hover:border-brand-coral/40 bg-brand-offwhite/60 hover:bg-brand-coral/5 transition-all text-left flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Share2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-brand-blue group-hover:text-brand-coral transition-colors">
                      Copy Shareable Report Link
                    </h4>
                    <p className="text-xs font-body text-text-muted">
                      {copiedLink ? 'Link copied to clipboard!' : 'Share interactive web view with team'}
                    </p>
                  </div>
                </div>
                {copiedLink ? <Check size={18} className="text-emerald-500" /> : <Share2 size={18} className="text-gray-400 group-hover:text-brand-coral" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
