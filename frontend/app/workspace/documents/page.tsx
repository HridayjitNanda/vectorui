'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Sparkles, Printer, Plus } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { DocumentType, GeneratedDoc } from '@/lib/execution/types';
import { loadGeneratedDocs, generateBusinessDocument } from '@/lib/execution/documentGenerator';
import { exportMarkdownFile, exportPDFPreview } from '@/lib/execution/exportManager';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';

const TEMPLATES: DocumentType[] = [
  'Business Plan',
  'Pitch Deck',
  'Investment Memo',
  'Financial Forecast',
  'Supplier Comparison',
  'Risk Report',
  'Launch Checklist',
  'NDA Agreement',
  'Service Agreement',
];

export default function DocumentsPage() {
  const { report, profile: rawProfile } = useWorkspace();
  const [docs, setDocs] = useState<GeneratedDoc[]>(loadGeneratedDocs());
  const [activeDoc, setActiveDoc] = useState<GeneratedDoc | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);

  const handleGenerate = async (docType: DocumentType) => {
    setIsGenerating(true);
    try {
      const doc = await generateBusinessDocument(docType, profile, report);
      setDocs(loadGeneratedDocs());
      setActiveDoc(doc);
    } catch (err) {
      console.error('Doc gen error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Document Generation Center</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue">Business Documents & Pitch Decks</h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Generate formal bankable documents and agreements using workspace context</p>
        </div>
      </div>

      {/* Templates Row */}
      <div className="space-y-2">
        <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Available Document Templates</p>
        <div className="flex flex-wrap gap-2">
          {TEMPLATES.map((tmpl) => (
            <button
              key={tmpl}
              onClick={() => handleGenerate(tmpl)}
              disabled={isGenerating}
              className="text-xs bg-ws-surface border border-gray-200 hover:border-brand-coral hover:text-brand-coral text-gray-700 font-heading font-semibold px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 disabled:opacity-50"
            >
              <Sparkles size={12} className="text-brand-coral" />
              <span>{tmpl}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Generated Docs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {docs.map((doc) => (
          <div
            key={doc.id}
            onClick={() => setActiveDoc(doc)}
            className="bg-ws-surface rounded-2xl border border-gray-100 p-4 hover:border-brand-coral cursor-pointer transition-all space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-xl bg-orange-50 text-brand-coral flex items-center justify-center">
                <FileText size={16} />
              </div>
              <span className="text-[10px] text-gray-400 font-body">{doc.generatedAt}</span>
            </div>

            <div>
              <h3 className="font-heading font-bold text-brand-blue text-sm">{doc.title}</h3>
              <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral">{doc.type}</span>
            </div>

            <p className="text-xs text-gray-500 font-body line-clamp-3 leading-relaxed">{doc.content.replace(/[#*]/g, '')}</p>
          </div>
        ))}

        {docs.length === 0 && !isGenerating && (
          <div className="col-span-3 text-center py-12 bg-ws-surface rounded-2xl border border-gray-100">
            <FileText size={32} className="text-gray-300 mx-auto mb-2" />
            <p className="text-xs text-gray-400 font-body">No documents generated yet. Click a template above to generate your first document.</p>
          </div>
        )}
      </div>

      {/* Document Viewer Modal */}
      <AnimatePresence>
        {activeDoc && (
          <div className="fixed inset-0 bg-brand-blue/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-3xl overflow-hidden flex flex-col max-h-[85vh]"
            >
              <div className="bg-brand-blue text-white px-6 py-4 flex items-center justify-between flex-shrink-0">
                <h3 className="font-heading font-bold text-base">{activeDoc.title}</h3>
                <button onClick={() => setActiveDoc(null)} className="text-white/60 hover:text-white">✕</button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 font-body text-xs text-gray-700 whitespace-pre-line leading-relaxed bg-gray-50/50">
                {activeDoc.content}
              </div>

              <div className="p-4 border-t border-gray-100 bg-white flex justify-end gap-2 flex-shrink-0">
                <button
                  onClick={() => exportMarkdownFile(`${activeDoc.title}.md`, activeDoc.content)}
                  className="bg-ws-subtle border border-gray-200 px-4 py-2 rounded-xl text-xs font-heading font-semibold hover:bg-gray-100"
                >
                  Export Markdown
                </button>
                <button
                  onClick={() => exportPDFPreview(`${activeDoc.title}.pdf`, activeDoc.title, activeDoc.content)}
                  className="bg-brand-coral text-white px-4 py-2 rounded-xl text-xs font-heading font-semibold shadow-coral hover:opacity-90 flex items-center gap-1.5"
                >
                  <Printer size={13} /> Print / Export PDF
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
