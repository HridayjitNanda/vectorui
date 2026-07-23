'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Plus, Rocket, Copy, Trash2, ArrowRight, Building2, MapPin, Activity, CheckCircle2, Clock } from 'lucide-react';
import Link from 'next/link';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { useAuth } from '@/contexts/AuthContext';
import { clearInterviewStorage } from '@/hooks/useInterviewState';
import NewStartupModal from '@/components/workspace/NewStartupModal';

function WorkspaceCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-4 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="w-20 h-5 bg-[#FFF1D6] rounded-lg border border-[#1E1E2A]" />
        <div className="w-16 h-5 bg-[#4FC3C8]/40 rounded-xl border border-[#1E1E2A]" />
      </div>
      <div className="space-y-2">
        <div className="w-3/4 h-6 bg-gray-200 rounded-lg" />
        <div className="w-1/2 h-4 bg-gray-100 rounded-lg" />
      </div>
      <div className="h-16 bg-[#FFF9EF] border-2 border-[#1E1E2A] rounded-2xl p-3 shadow-[2px_2px_0px_#1E1E2A]" />
      <div className="w-full h-10 bg-[#FF7B6B]/20 rounded-2xl border-2 border-[#1E1E2A]" />
    </div>
  );
}

export default function WorkspacesPage() {
  const { workspaces, switchWorkspace, duplicateWs, deleteWs, isLoading } = useWorkspace();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const handleOpen = (id: string) => {
    switchWorkspace(id);
    router.push('/workspace');
  };

  const handleCreateNew = () => {
    clearInterviewStorage();
    router.push('/onboarding');
  };

  return (
    <div className="min-h-screen bg-[#FFF1D6] p-4 sm:p-8 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-[#FFD6B8] blob-1 opacity-70 filter blur-xl animate-float-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#4FC3C8] blob-2 opacity-50 filter blur-2xl animate-float-slow" style={{ animationDelay: '2s' }} />

      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-3 border-[#1E1E2A] pb-6">
          <div className="space-y-1">
            <Link href="/" className="inline-flex items-center gap-2 group mb-1">
              <div className="bg-[#FF7B6B] text-white px-3.5 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] flex items-center gap-1.5 -rotate-2">
                <Sparkles size={16} className="text-[#FFD84D]" />
                <span className="font-heading font-extrabold text-base tracking-tight text-[#1E1E2A]">
                  Vector<span className="text-[#FFD84D]">.ai</span>
                </span>
              </div>
              <span className="text-xs font-heading font-extrabold uppercase bg-[#FFD84D] px-2.5 py-0.5 rounded-lg border border-[#1E1E2A]">
                SaaS Workspaces
              </span>
            </Link>

            <h1 className="font-heading font-black text-3xl sm:text-4xl text-[#1E1E2A]">
              My Startup Workspaces
            </h1>
            <p className="font-body text-xs sm:text-sm text-[#1E1E2A]/80">
              Welcome back, <span className="font-heading font-extrabold text-[#FF7B6B]">{user?.name || 'Founder'}</span>! Select or create a startup workspace to launch.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCreateNew}
              className="bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A] font-heading font-extrabold text-xs sm:text-sm px-6 py-3 rounded-2xl border-2 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#1E1E2A] transition-all flex items-center gap-2"
            >
              <Plus size={18} />
              <span>+ New Startup</span>
            </button>

            <button
              onClick={logout}
              className="bg-white text-[#1E1E2A] font-heading font-bold text-xs px-3.5 py-3 rounded-2xl border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] hover:bg-[#FFD6B8] transition-all"
            >
              Log Out
            </button>
          </div>
        </div>

        {/* Workspaces Card Grid OR Empty State */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <WorkspaceCardSkeleton />
            <WorkspaceCardSkeleton />
            <WorkspaceCardSkeleton />
          </div>
        ) : workspaces.length === 0 ? (
          /* EMPTY STATE */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border-3 border-[#1E1E2A] rounded-3xl p-12 shadow-[8px_8px_0px_#1E1E2A] text-center space-y-6 max-w-xl mx-auto my-12"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#FFD84D] border-3 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] flex items-center justify-center text-[#1E1E2A] mx-auto -rotate-3">
              <Rocket size={32} />
            </div>

            <div className="space-y-2">
              <h2 className="font-heading font-black text-2xl text-[#1E1E2A]">
                No startups yet. Create your first venture.
              </h2>
              <p className="font-body text-xs sm:text-sm text-[#1E1E2A]/80 max-w-sm mx-auto">
                Turn any business idea into a complete execution strategy powered by AI.
              </p>
            </div>

            <button
              onClick={handleCreateNew}
              className="bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A] font-heading font-black text-sm uppercase tracking-wider px-8 py-4 rounded-2xl border-3 border-[#1E1E2A] shadow-[5px_5px_0px_#1E1E2A] transition-all inline-flex items-center gap-2"
            >
              <Plus size={20} />
              <span>+ Create New Startup</span>
            </button>
          </motion.div>
        ) : (
          /* WORKSPACES GRID */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workspaces.map((ws) => (
              <motion.div
                key={ws.id}
                whileHover={{ y: -4 }}
                className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-5 flex flex-col justify-between relative group"
              >
                <div className="space-y-4">
                  {/* Top Badge & Score */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-heading font-extrabold uppercase px-2.5 py-1 rounded-lg border border-[#1E1E2A] bg-[#FFF1D6] text-[#1E1E2A]">
                      {ws.industry}
                    </span>

                    <span className="text-xs font-heading font-black px-2.5 py-1 rounded-xl border border-[#1E1E2A] bg-[#4FC3C8] text-[#1E1E2A] shadow-[1.5px_1.5px_0px_#1E1E2A]">
                      {ws.healthScore}/100 Score
                    </span>
                  </div>

                  {/* Title & Location */}
                  <div className="space-y-1">
                    <h3 className="font-heading font-black text-xl text-[#1E1E2A] group-hover:text-[#FF7B6B] transition-colors">
                      {ws.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-[#1E1E2A]/70 font-body">
                      <MapPin size={13} className="text-[#FF7B6B]" />
                      <span>{ws.location}</span>
                    </div>
                  </div>

                  {/* Budget & Target Goal */}
                  <div className="bg-[#FFF9EF] border-2 border-[#1E1E2A] rounded-2xl p-3 space-y-1 text-xs font-body shadow-[2px_2px_0px_#1E1E2A]">
                    <div className="flex justify-between font-heading font-bold text-[#1E1E2A]">
                      <span>Target Capital:</span>
                      <span className="text-[#FF7B6B]">{ws.budget}</span>
                    </div>
                    <p className="text-[11px] text-[#1E1E2A]/80 line-clamp-2 pt-0.5">
                      Goal: {ws.goals}
                    </p>
                  </div>

                  {/* Progress Indicator */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-[11px] font-heading font-bold text-[#1E1E2A]">
                      <span>Preparedness</span>
                      <span>{ws.progress}%</span>
                    </div>
                    <div className="w-full bg-[#FFF1D6] h-2 rounded-full border border-[#1E1E2A] overflow-hidden">
                      <div
                        className="bg-[#FF7B6B] h-full rounded-full transition-all duration-500"
                        style={{ width: `${ws.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="space-y-2 pt-2 border-t border-[#1E1E2A]/10">
                  <button
                    onClick={() => handleOpen(ws.id)}
                    className="w-full bg-[#FFD84D] hover:bg-[#FF7B6B] hover:text-white text-[#1E1E2A] font-heading font-black text-xs uppercase tracking-wider py-3 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2"
                  >
                    <span>Open Workspace</span>
                    <ArrowRight size={14} />
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => duplicateWs(ws.id)}
                      className="bg-[#FFF1D6] hover:bg-white text-[#1E1E2A] font-heading font-bold text-[11px] py-2 px-3 rounded-xl border border-[#1E1E2A] flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Copy size={12} />
                      <span>Duplicate</span>
                    </button>

                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to permanently delete "${ws.name}"?`)) {
                          deleteWs(ws.id);
                        }
                      }}
                      className="bg-white hover:bg-red-50 text-red-600 font-heading font-bold text-[11px] py-2 px-3 rounded-xl border border-red-200 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Trash2 size={12} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

      <NewStartupModal isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />
    </div>
  );
}
