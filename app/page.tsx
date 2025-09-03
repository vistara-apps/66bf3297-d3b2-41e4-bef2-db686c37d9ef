'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from './components/AppShell';
import { BetCard } from './components/BetCard';
import { StatsCard } from './components/StatsCard';
import { BettingChart } from './components/BettingChart';
import { CreateBetModal } from './components/CreateBetModal';
import { Tabs } from './components/Tabs';
import { useBets } from './hooks/useBets';
import { Plus, TrendingUp, Users, DollarSign, Target } from 'lucide-react';

export default function HomePage() {
  const { bets, loading, stats, createBet, stakeBet } = useBets();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const filteredBets = bets.filter(bet => {
    if (activeTab === 'all') return true;
    if (activeTab === 'open') return bet.status === 'open';
    if (activeTab === 'active') return bet.status === 'in_progress';
    if (activeTab === 'resolved') return bet.status === 'resolved';
    return true;
  });

  const tabsData = [
    {
      id: 'all',
      label: 'All Bets',
      content: (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBets.map((bet) => (
            <BetCard
              key={bet.betId}
              bet={bet}
              variant={bet.status === 'resolved' ? 'resolved' : 'open'}
              onStake={stakeBet}
            />
          ))}
        </div>
      ),
    },
    {
      id: 'open',
      label: 'Open Markets',
      content: (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBets.map((bet) => (
            <BetCard
              key={bet.betId}
              bet={bet}
              variant="open"
              onStake={stakeBet}
            />
          ))}
        </div>
      ),
    },
    {
      id: 'active',
      label: 'In Progress',
      content: (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBets.map((bet) => (
            <BetCard
              key={bet.betId}
              bet={bet}
              variant="open"
              onStake={stakeBet}
            />
          ))}
        </div>
      ),
    },
    {
      id: 'resolved',
      label: 'Resolved',
      content: (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBets.map((bet) => (
            <BetCard
              key={bet.betId}
              bet={bet}
              variant="resolved"
              onStake={stakeBet}
            />
          ))}
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin w-12 h-12 border-4 border-white/20 border-t-white rounded-full"></div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Bet<span className="gradient-text">Base</span>
          </h1>
          <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
            For smart contracts in decentralized betting markets.
            Create bets, stake on your predictions and win with transparent on-chain execution.
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary px-8 py-4 rounded-xl font-semibold text-lg hover:scale-105 transition-all duration-200 shadow-2xl"
          >
            <Plus className="w-5 h-5 mr-2 inline" />
            Create Bet
          </button>
        </motion.div>

        {/* Stats Section */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <StatsCard
              title="Total Bets"
              value={stats.totalBets}
              icon={Target}
              trend={{ value: 12.5, isPositive: true }}
              color="blue"
            />
            <StatsCard
              title="Active Markets"
              value={stats.activeBets}
              icon={TrendingUp}
              trend={{ value: 8.2, isPositive: true }}
              color="green"
            />
            <StatsCard
              title="Total Volume"
              value={`$${stats.totalVolume.toLocaleString()}`}
              icon={DollarSign}
              trend={{ value: 15.7, isPositive: true }}
              color="purple"
            />
            <StatsCard
              title="Win Rate"
              value={`${stats.winRate}%`}
              icon={Users}
              trend={{ value: -2.1, isPositive: false }}
              color="orange"
            />
          </div>
        )}

        {/* Chart Section */}
        <div className="mb-12">
          <BettingChart />
        </div>

        {/* Betting Markets */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">BETTING MARKETS</h2>
              <p className="text-white/60">Discover and participate in active prediction markets</p>
            </div>
          </div>

          <Tabs
            tabs={tabsData}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>

        {/* Empty State */}
        {filteredBets.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-10 h-10 text-white/40" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No bets found</h3>
            <p className="text-white/60 mb-6">
              {activeTab === 'all' 
                ? 'Be the first to create a betting market!'
                : `No ${activeTab} bets at the moment.`
              }
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary px-6 py-3 rounded-lg font-medium"
            >
              <Plus className="w-4 h-4 mr-2 inline" />
              Create First Bet
            </button>
          </motion.div>
        )}
      </div>

      {/* Create Bet Modal */}
      <CreateBetModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={createBet}
      />
    </AppShell>
  );
}
