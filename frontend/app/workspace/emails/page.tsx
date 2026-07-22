'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Copy, Check, Sparkles } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { EmailType, GeneratedEmail } from '@/lib/execution/types';
import { loadGeneratedEmails, generateOutreachEmail } from '@/lib/execution/emailGenerator';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';

const EMAIL_TYPES: EmailType[] = [
  'Supplier Inquiry',
  'Investor Intro',
  'Manufacturer Request',
  'Influencer Seeding',
  'Legal Inquiry',
  'Customer Welcome',
];

export default function EmailsPage() {
  const { report, profile: rawProfile } = useWorkspace();
  const [emails, setEmails] = useState<GeneratedEmail[]>(loadGeneratedEmails());
  const [activeEmail, setActiveEmail] = useState<GeneratedEmail | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);

  const handleGenerate = async (type: EmailType) => {
    setIsGenerating(true);
    try {
      const email = await generateOutreachEmail(type, profile, report);
      setEmails(loadGeneratedEmails());
      setActiveEmail(email);
    } catch (err) {
      console.error('Email gen error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Outreach Communications</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue">Professional Email Generator</h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Generate tailored outreach drafts for suppliers, investors, and creators</p>
        </div>
      </div>

      {/* Templates */}
      <div className="space-y-2">
        <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Select Outreach Template</p>
        <div className="flex flex-wrap gap-2">
          {EMAIL_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => handleGenerate(type)}
              disabled={isGenerating}
              className="text-xs bg-ws-surface border border-gray-200 hover:border-brand-coral hover:text-brand-coral text-gray-700 font-heading font-semibold px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 disabled:opacity-50"
            >
              <Sparkles size={12} className="text-brand-coral" />
              <span>{type}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Emails Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {emails.map((em) => (
          <div key={em.id} className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-orange-50 text-brand-coral px-2.5 py-0.5 rounded-full">
                {em.type}
              </span>
              <button
                onClick={() => handleCopy(em.id, `Subject: ${em.subject}\n\n${em.body}`)}
                className="text-xs text-gray-400 hover:text-brand-coral font-heading font-semibold flex items-center gap-1"
              >
                {copiedId === em.id ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                {copiedId === em.id ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div>
              <p className="text-[10px] text-gray-400 font-body">Recipient: {em.recipientRole}</p>
              <h3 className="font-heading font-bold text-brand-blue text-sm">{em.subject}</h3>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 text-xs font-body text-gray-700 whitespace-pre-line leading-relaxed max-h-48 overflow-y-auto">
              {em.body}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
