'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { loadWorkspaceTasks, updateTaskStatus } from '@/lib/adaptive/taskService';
import { loadTeamMembers } from '@/lib/adaptive/teamService';
import { WorkspaceTask, TaskStatus } from '@/lib/adaptive/types';

const COLUMNS: TaskStatus[] = ['Backlog', 'To Do', 'In Progress', 'Review', 'Completed'];

const COLUMN_COLORS: Record<TaskStatus, string> = {
  Backlog: 'bg-gray-100 text-gray-700',
  'To Do': 'bg-blue-50 text-blue-700 border-blue-100',
  'In Progress': 'bg-amber-50 text-amber-700 border-amber-100',
  Review: 'bg-purple-50 text-purple-700 border-purple-100',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
};

export default function TasksPage() {
  const { report } = useWorkspace();
  const [members] = useState(loadTeamMembers());
  const [tasks, setTasks] = useState<WorkspaceTask[]>(loadWorkspaceTasks(report, members));
  const [selectedTask, setSelectedTask] = useState<WorkspaceTask | null>(null);

  const handleMoveStatus = (taskId: string, newStatus: TaskStatus) => {
    const updated = updateTaskStatus(taskId, newStatus);
    setTasks(updated);
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask({ ...selectedTask, status: newStatus });
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 h-[calc(100vh-4rem)] flex flex-col">
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Execution System</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue">Kanban Task Board</h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">{tasks.length} tasks derived from Launch Roadmap</p>
        </div>
      </div>

      {/* 5 Column Kanban Grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto overflow-y-hidden pb-2">
        {COLUMNS.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col);
          const colColor = COLUMN_COLORS[col];

          return (
            <div key={col} className="bg-ws-surface rounded-2xl border border-gray-100 p-3.5 flex flex-col h-full min-w-[220px]">
              {/* Column Header */}
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100 flex-shrink-0">
                <span className={`text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${colColor}`}>
                  {col}
                </span>
                <span className="text-xs font-body text-gray-400 font-semibold">{colTasks.length}</span>
              </div>

              {/* Task Cards Scroll Container */}
              <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                {colTasks.map((task) => {
                  const owner = members.find((m) => m.id === task.ownerId || m.role === task.suggestedRole);
                  return (
                    <motion.div
                      key={task.id}
                      layout
                      onClick={() => setSelectedTask(task)}
                      whileHover={{ y: -2 }}
                      className="bg-ws-subtle rounded-xl p-3.5 border border-gray-100 hover:border-brand-coral cursor-pointer transition-all space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] font-heading font-bold px-2 py-0.5 rounded ${
                          task.priority === 'P1' ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {task.priority}
                        </span>
                        <span className="text-[10px] text-gray-400 font-body">{task.deadline}</span>
                      </div>

                      <h4 className="font-heading font-semibold text-brand-blue text-xs leading-snug">{task.title}</h4>

                      <div className="flex items-center justify-between text-[10px] text-gray-400 font-body pt-1 border-t border-gray-100">
                        <span className="flex items-center gap-1 text-gray-600 font-medium">
                          <User size={10} /> {owner?.name || task.suggestedRole || 'Unassigned'}
                        </span>
                        <div className="flex items-center gap-1">
                          {col !== 'Completed' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                const nextCol = COLUMNS[COLUMNS.indexOf(col) + 1];
                                if (nextCol) handleMoveStatus(task.id, nextCol);
                              }}
                              className="text-brand-coral font-bold hover:underline"
                            >
                              Move →
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Task Detail Drawer */}
      <AnimatePresence>
        {selectedTask && (
          <div className="fixed inset-0 bg-brand-blue/40 backdrop-blur-sm z-50 flex justify-end">
            <motion.div
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              className="w-full max-w-md bg-white h-full shadow-2xl border-l border-gray-100 p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-orange-50 text-brand-coral px-2.5 py-0.5 rounded-full">
                    {selectedTask.priority} · {selectedTask.category}
                  </span>
                  <button onClick={() => setSelectedTask(null)} className="text-gray-400 hover:text-gray-600">
                    ✕
                  </button>
                </div>

                <h3 className="font-heading font-bold text-brand-blue text-lg">{selectedTask.title}</h3>
                <p className="text-xs text-gray-600 font-body leading-relaxed">{selectedTask.description}</p>

                {/* Move Status */}
                <div>
                  <label className="block text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400 mb-1.5">Change Status</label>
                  <div className="flex flex-wrap gap-1.5">
                    {COLUMNS.map((col) => (
                      <button
                        key={col}
                        onClick={() => handleMoveStatus(selectedTask.id, col)}
                        className={`text-xs font-heading font-semibold px-3 py-1.5 rounded-xl transition-all ${
                          selectedTask.status === col
                            ? 'bg-brand-coral text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>

                {/* AI Suggestion */}
                {selectedTask.aiSuggestion && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-xs font-body text-blue-900 leading-relaxed">
                    💡 {selectedTask.aiSuggestion}
                  </div>
                )}
              </div>

              <button
                onClick={() => setSelectedTask(null)}
                className="w-full py-2.5 bg-brand-blue text-white font-heading font-bold text-xs rounded-xl"
              >
                Close Task Drawer
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
