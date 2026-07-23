'use client';

import { useState, useEffect } from 'react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import CoFounderChat from '@/components/cofounder/CoFounderChat';
import CoFounderSidebar from '@/components/cofounder/CoFounderSidebar';
import StrategyMeetingModal from '@/components/cofounder/StrategyMeetingModal';
import WeeklyReviewModal from '@/components/cofounder/WeeklyReviewModal';
import { CoFounderMessage, DecisionLogRecord } from '@/lib/cofounder/types';
import { loadChatHistory, saveChatHistory, loadDecisionLogs, saveDecisionLog } from '@/lib/cofounder/memoryManager';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';

export default function CoFounderPage() {
  const { profile: rawProfile, report } = useWorkspace();
  const [messages, setMessages] = useState<CoFounderMessage[]>([]);
  const [decisions, setDecisions] = useState<DecisionLogRecord[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [isMeetingOpen, setIsMeetingOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  const profile = rawProfile ? toNormalizedProfile(rawProfile, report) : null;

  useEffect(() => {
    if (profile) {
      const savedHistory = loadChatHistory(profile.businessName);
      const savedDecisions = loadDecisionLogs(profile.businessName);

      if (savedHistory.length === 0) {
        const welcomeMsg: CoFounderMessage = {
          id: 'welcome-1',
          sender: 'cofounder',
          text: `Welcome back! As co-founder of **${profile.businessName}**, I'm focused on our ${profile.budgetFormatted} launch strategy in ${profile.city}. All workspace data, suppliers, and risks for ${profile.businessType} are loaded into my context. What shall we tackle today?`,
          timestamp: 'Just now',
          actions: [
            { label: 'Review Launch Roadmap', href: '/workspace/roadmap' },
            { label: 'Check Budget Allocation', href: '/workspace/budget' },
          ],
        };
        setMessages([welcomeMsg]);
        saveChatHistory([welcomeMsg], profile.businessName);
      } else {
        setMessages(savedHistory);
      }
      setDecisions(savedDecisions);
    }
  }, [profile?.businessName, profile?.city, profile?.budgetFormatted, profile?.businessType]);

  if (!profile) return null;

  const handleSendMessage = async (query: string) => {
    const userMsg: CoFounderMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    saveChatHistory(updatedMessages, profile.businessName);
    setIsThinking(true);

    try {
      const res = await fetch('/api/cofounder/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          profile,
          report,
          decisions,
          history: updatedMessages,
        }),
      });

      const data = await res.json();
      if (data.response) {
        const botMsg: CoFounderMessage = {
          id: `c-${Date.now()}`,
          sender: 'cofounder',
          text: data.response.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actions: data.response.actions,
          followUpOptions: data.response.followUpOptions,
          decisionCandidate: data.response.decisionCandidate,
          insights: data.response.insights,
        };
        const finalMessages = [...updatedMessages, botMsg];
        setMessages(finalMessages);
        saveChatHistory(finalMessages, profile.businessName);
      }
    } catch (err) {
      console.error('Co-Founder Chat error:', err);
      const fallbackBotMsg: CoFounderMessage = {
        id: `c-err-${Date.now()}`,
        sender: 'cofounder',
        text: `Regarding "${query}" for ${profile.businessName}: My strategic advice is to focus on Month 1 product-market fit in ${profile.city}, keeping 35% capital for core inventory and 25% for targeted customer acquisition.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      const finalMessages = [...updatedMessages, fallbackBotMsg];
      setMessages(finalMessages);
      saveChatHistory(finalMessages, profile.businessName);
    } finally {
      setIsThinking(false);
    }
  };

  const handleLogDecision = (record: DecisionLogRecord) => {
    const updated = saveDecisionLog(record, profile.businessName);
    setDecisions(updated);
  };

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left Chat Feed */}
      <CoFounderChat
        messages={messages}
        onSendMessage={handleSendMessage}
        onLogDecision={handleLogDecision}
        isThinking={isThinking}
      />

      {/* Right Intelligence Sidebar */}
      <CoFounderSidebar
        decisions={decisions}
        onOpenMeeting={() => setIsMeetingOpen(true)}
        onOpenReview={() => setIsReviewOpen(true)}
      />

      {/* Interactive Modals */}
      <StrategyMeetingModal isOpen={isMeetingOpen} onClose={() => setIsMeetingOpen(false)} />
      <WeeklyReviewModal isOpen={isReviewOpen} onClose={() => setIsReviewOpen(false)} />
    </div>
  );
}
