'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, CheckCircle2, Circle, ChevronDown, ChevronUp } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

export default function LaunchRoadmapPage() {
  const { report, logDecision } = useWorkspace();
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [expandedWeek, setExpandedWeek] = useState<number | null>(0);

  if (!report) return null;

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => {
      const next = { ...prev, [taskId]: !prev[taskId] };
      return next;
    });
  };

  const totalTasks = report.roadmap.reduce((acc, curr) => acc + curr.tasks.length, 0);
  const doneCount = Object.values(completedTasks).filter(Boolean).length;
  const progressPct = Math.round((doneCount / totalTasks) * 100) || 0;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Launch Roadmap</p>
        <h2 className="text-xl font-heading font-bold text-brand-blue">Execution Timeline</h2>
        <p className="text-sm text-gray-400 font-body mt-0.5">{report.roadmap.length}-Week step-by-step milestones to launch {report.businessName}</p>
      </motion.div>

      {/* Progress Card */}
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-ws-surface rounded-2xl border border-gray-100 p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Rocket size={16} className="text-brand-coral" />
            <h3 className="font-heading font-bold text-brand-blue text-sm">Overall Launch Progress</h3>
          </div>
          <span className="font-heading font-bold text-brand-coral text-sm">{progressPct}% Complete</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
          <motion.div className="h-full bg-gradient-coral rounded-full"
            initial={{ width: 0 }} animate={{ width: `${progressPct}%` }} transition={{ duration: 0.5 }} />
        </div>
        <p className="text-xs text-gray-400 font-body mt-2">{doneCount} of {totalTasks} tasks completed</p>
      </motion.div>

      {/* Timeline Accordion */}
      <div className="space-y-4">
        {report.roadmap.map((week, idx) => {
          const isExpanded = expandedWeek === idx;
          const weekDone = week.tasks.filter((_, tIdx) => completedTasks[`w${idx}-t${tIdx}`]).length;

          return (
            <motion.div key={idx} variants={fade} initial="hidden" animate="visible"
              className="bg-ws-surface rounded-2xl border border-gray-100 overflow-hidden">
              <button
                onClick={() => setExpandedWeek(isExpanded ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between hover:bg-gray-50/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-heading font-bold text-xs ${
                    weekDone === week.tasks.length ? 'bg-emerald-50 text-emerald-600' : 'bg-ws-active text-brand-coral'
                  }`}>
                    {week.week.replace('Week ', 'W')}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-brand-blue text-sm">{week.title}</h3>
                    <p className="text-xs text-gray-400 font-body mt-0.5">{week.milestone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 font-body">{weekDone}/{week.tasks.length} tasks</span>
                  {isExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-gray-50 px-5 py-4 space-y-2 bg-gray-50/30"
                  >
                    {week.tasks.map((task, tIdx) => {
                      const taskId = `w${idx}-t${tIdx}`;
                      const isDone = Boolean(completedTasks[taskId]);

                      return (
                        <div
                          key={tIdx}
                          onClick={() => toggleTask(taskId)}
                          className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-white transition-colors cursor-pointer"
                        >
                          {isDone ? (
                            <CheckCircle2 size={16} className="text-brand-coral flex-shrink-0" />
                          ) : (
                            <Circle size={16} className="text-gray-300 flex-shrink-0" />
                          )}
                          <span className={`text-sm font-body ${isDone ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                            {task}
                          </span>
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
