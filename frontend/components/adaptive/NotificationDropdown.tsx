'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, ArrowRight } from 'lucide-react';
import { loadNotifications, markNotificationsAsRead } from '@/lib/adaptive/notificationService';
import { NotificationItem } from '@/lib/adaptive/types';

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(loadNotifications());

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkRead = () => {
    const updated = markNotificationsAsRead();
    setNotifications(updated);
  };

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors"
        title="Notification Center"
      >
        <Bell size={16} />
        {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-coral" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-ws-subtle">
                <div className="flex items-center gap-2">
                  <h4 className="font-heading font-bold text-brand-blue text-xs uppercase tracking-wider">Notifications</h4>
                  {unreadCount > 0 && (
                    <span className="bg-brand-coral text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button onClick={handleMarkRead} className="text-[10px] text-gray-400 hover:text-brand-coral font-body">
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
                {notifications.map((n) => (
                  <div key={n.id} className={`p-3 space-y-1 transition-colors ${!n.read ? 'bg-orange-50/30' : ''}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-xs text-brand-blue">{n.title}</span>
                      <span className="text-[10px] text-gray-400">{n.timestamp}</span>
                    </div>
                    <p className="text-xs text-gray-600 font-body leading-relaxed">{n.message}</p>
                    {n.actionHref && (
                      <Link
                        href={n.actionHref}
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1 text-[11px] font-heading font-semibold text-brand-coral hover:underline pt-0.5"
                      >
                        View Details <ArrowRight size={10} />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
