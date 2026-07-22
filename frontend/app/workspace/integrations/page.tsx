'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { IntegrationCard } from '@/lib/execution/types';

const INTEGRATIONS: IntegrationCard[] = [
  {
    id: 'int-1',
    name: 'Google Workspace / Drive',
    category: 'Workspace',
    description: 'Export business plans, pitch decks, and financial forecasts directly to Google Docs & Sheets.',
    icon: '📁',
    status: 'Connected',
    popularAction: 'Export Docs to Google Drive',
  },
  {
    id: 'int-2',
    name: 'Notion Workspace',
    category: 'Workspace',
    description: 'Sync launch roadmap, tasks, and strategy meeting notes directly into your Notion workspace.',
    icon: '📝',
    status: 'Available',
    popularAction: 'Sync Roadmap to Notion',
  },
  {
    id: 'int-3',
    name: 'Shopify Storefront',
    category: 'E-Commerce',
    description: 'Automatically upload product catalog, pricing strategies, and collection categories to Shopify.',
    icon: '🛍️',
    status: 'Available',
    popularAction: 'Push Catalog to Shopify',
  },
  {
    id: 'int-4',
    name: 'Stripe / Razorpay Payments',
    category: 'Finance',
    description: 'Sync payment gateway checkout APIs and monitor real-time revenue collection against budget.',
    icon: '💳',
    status: 'Connected',
    popularAction: 'Sync Cash Flow Transactions',
  },
  {
    id: 'int-5',
    name: 'Slack Team Communications',
    category: 'Communication',
    description: 'Receive proactive AI alerts, decision updates, and daily task summaries inside Slack channels.',
    icon: '💬',
    status: 'Available',
    popularAction: 'Post AI Alerts to #general',
  },
  {
    id: 'int-6',
    name: 'Meta & Instagram Ads Manager',
    category: 'Marketing',
    description: 'Export AI-generated ad copy, target audience personas, and budget limits directly into Meta Ads.',
    icon: '📢',
    status: 'Coming Soon',
    popularAction: 'Push Ad Copy to Meta Ads',
  },
];

export default function IntegrationsPage() {
  const [cards] = useState<IntegrationCard[]>(INTEGRATIONS);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Ecosystem & Connections</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue">Integrations Hub</h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Connect Vector to your tech stack for seamless execution</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            whileHover={{ y: -2 }}
            className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl">{card.icon}</span>
                <span className={`text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  card.status === 'Connected' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {card.status}
                </span>
              </div>

              <div>
                <h3 className="font-heading font-bold text-brand-blue text-base">{card.name}</h3>
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">{card.category}</span>
              </div>

              <p className="text-xs text-gray-600 font-body leading-relaxed">{card.description}</p>
            </div>

            <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
              <span className="text-[10px] text-gray-400 font-body">{card.popularAction}</span>
              <button
                className={`text-xs font-heading font-semibold px-3 py-1.5 rounded-xl transition-all ${
                  card.status === 'Connected'
                    ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                    : 'bg-brand-blue text-white hover:bg-brand-blue/90'
                }`}
              >
                {card.status === 'Connected' ? 'Manage' : 'Connect'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
