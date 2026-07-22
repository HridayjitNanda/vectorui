'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Palette, Calendar, MessageSquare, Layers } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { BrandingKit } from '@/lib/execution/types';
import { loadBrandingKit, generateBrandIdentityKit } from '@/lib/execution/brandingStudio';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';

export default function BrandingPage() {
  const { report, profile: rawProfile } = useWorkspace();
  const [kit, setKit] = useState<BrandingKit | null>(loadBrandingKit());
  const [isGenerating, setIsGenerating] = useState(false);

  if (!rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);

  const handleGenerateKit = async () => {
    setIsGenerating(true);
    try {
      const newKit = await generateBrandIdentityKit(profile, report);
      setKit(newKit);
    } catch (err) {
      console.error('Branding gen error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Brand & Creative Assets</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue">Branding & Content Studio</h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Brand story, mission, color guidelines, logo brief, and 30-day social launch calendar</p>
        </div>

        <button
          onClick={handleGenerateKit}
          disabled={isGenerating}
          className="inline-flex items-center gap-2 bg-gradient-coral text-white text-xs font-heading font-semibold px-4 py-2.5 rounded-xl shadow-coral hover:opacity-90 disabled:opacity-50 transition-all"
        >
          {isGenerating ? 'Generating Kit…' : 'Generate Brand Identity Kit'}
        </button>
      </div>

      {kit ? (
        <div className="space-y-6">
          {/* Brand Story & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-2">
              <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral">Brand Story</span>
              <p className="text-xs font-body text-gray-700 leading-relaxed">{kit.brandStory}</p>
            </div>
            <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-2">
              <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-blue-600">Mission & Vision</span>
              <p className="text-xs font-body text-gray-700 font-semibold">{kit.mission}</p>
              <p className="text-xs font-body text-gray-500 mt-1">{kit.vision}</p>
            </div>
          </div>

          {/* Color Palette & Taglines */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Palette */}
            <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Palette size={15} className="text-brand-coral" />
                <h3 className="font-heading font-bold text-brand-blue text-xs uppercase tracking-wider">Color Direction</h3>
              </div>
              <div className="flex gap-3">
                {kit.colorPalette.map((col, idx) => (
                  <div key={idx} className="flex-1 space-y-1">
                    <div className="h-10 rounded-xl shadow-inner border border-gray-100" style={{ backgroundColor: col.hex }} />
                    <p className="text-xs font-heading font-bold text-brand-blue">{col.name}</p>
                    <p className="text-[10px] text-gray-400 font-mono">{col.hex}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Taglines */}
            <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-3">
              <div className="flex items-center gap-2">
                <MessageSquare size={15} className="text-purple-600" />
                <h3 className="font-heading font-bold text-brand-blue text-xs uppercase tracking-wider">Recommended Taglines</h3>
              </div>
              <ul className="space-y-1.5">
                {kit.taglines.map((t, idx) => (
                  <li key={idx} className="text-xs font-body font-semibold text-gray-700 bg-gray-50 p-2 rounded-xl">
                    “{t}”
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Media Launch Calendar */}
          <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Calendar size={15} className="text-emerald-600" />
              <h3 className="font-heading font-bold text-brand-blue text-xs uppercase tracking-wider">Social Media Launch Calendar</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {kit.socialMediaCalendar.map((post, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-heading font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                      {post.day} · {post.platform}
                    </span>
                  </div>
                  <p className="text-xs font-heading font-bold text-brand-blue">{post.postTitle}</p>
                  <p className="text-[11px] font-body text-gray-600 leading-snug">{post.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-ws-surface rounded-2xl border border-gray-100">
          <Palette size={40} className="text-brand-coral mx-auto mb-3" />
          <h3 className="font-heading font-bold text-brand-blue text-base mb-1">Generate Your Brand Identity Kit</h3>
          <p className="text-xs text-gray-400 font-body max-w-sm mx-auto mb-4">
            Create brand stories, logo briefs, color palettes, and social calendar tailored for {profile.businessName}.
          </p>
          <button
            onClick={handleGenerateKit}
            disabled={isGenerating}
            className="bg-gradient-coral text-white font-heading font-bold text-xs px-6 py-3 rounded-2xl shadow-coral"
          >
            Generate Brand Kit
          </button>
        </div>
      )}
    </div>
  );
}
