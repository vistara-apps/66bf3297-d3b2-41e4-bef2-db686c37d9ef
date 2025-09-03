'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, DollarSign, TrendingUp, Calendar } from 'lucide-react';
import { Bet } from '../types';
import { format } from 'date-fns';

interface BetCardProps {
  bet: Bet;
  variant?: 'open' | 'resolved';
  onStake?: (betId: string, outcome: string, amount: number) => void;
}

export function BetCard({ bet, variant = 'open', onStake }: BetCardProps) {
  const [selectedOutcome, setSelectedOutcome] = useState<string>('');
  const [stakeAmount, setStakeAmount] = useState<string>('');
  const [showStakeModal, setShowStakeModal] = useState(false);

  const handleStake = () => {
    if (selectedOutcome && stakeAmount && onStake) {
      onStake(bet.betId, selectedOutcome, parseFloat(stakeAmount));
      setShowStakeModal(false);
      setSelectedOutcome('');
      setStakeAmount('');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-green-400';
      case 'in_progress': return 'text-yellow-400';
      case 'resolved': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-400/20';
      case 'in_progress': return 'bg-yellow-400/20';
      case 'resolved': return 'bg-blue-400/20';
      default: return 'bg-gray-400/20';
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="bet-card rounded-xl p-6 transition-all duration-300"
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-2 leading-tight">
              {bet.description}
            </h3>
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusBg(bet.status)} ${getStatusColor(bet.status)}`}>
              <Clock className="w-3 h-3 mr-1" />
              {bet.status.charAt(0).toUpperCase() + bet.status.slice(1)}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center space-x-2 text-white/70">
            <DollarSign className="w-4 h-4 text-green-400" />
            <span className="text-sm">
              ${bet.totalStaked.toLocaleString()} staked
            </span>
          </div>
          <div className="flex items-center space-x-2 text-white/70">
            <Users className="w-4 h-4 text-blue-400" />
            <span className="text-sm">
              {bet.participantCount} participants
            </span>
          </div>
          <div className="flex items-center space-x-2 text-white/70 col-span-2">
            <Calendar className="w-4 h-4 text-purple-400" />
            <span className="text-sm">
              Ends {format(bet.endTime, 'MMM dd, yyyy')}
            </span>
          </div>
        </div>

        {/* Outcome Options */}
        <div className="mb-6">
          <h4 className="text-white/80 text-sm font-medium mb-3">Outcomes:</h4>
          <div className="grid gap-2">
            {bet.outcomeOptions.map((outcome, index) => (
              <div
                key={outcome}
                className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors duration-200"
              >
                <span className="text-white font-medium">{outcome}</span>
                {bet.status === 'resolved' && bet.winningOutcome === outcome && (
                  <span className="bg-green-400/20 text-green-400 px-2 py-1 rounded-full text-xs font-medium">
                    Winner
                  </span>
                )}
                {bet.status === 'open' && (
                  <div className="flex items-center space-x-2">
                    <span className="text-white/60 text-sm">
                      {Math.floor(Math.random() * 40 + 30)}% odds
                    </span>
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        {bet.status === 'open' && (
          <button
            onClick={() => setShowStakeModal(true)}
            className="w-full btn-primary py-3 rounded-lg font-medium transition-all duration-200 hover:scale-[1.02]"
          >
            Place Stake
          </button>
        )}

        {bet.status === 'resolved' && (
          <div className="w-full bg-blue-400/20 text-blue-400 py-3 rounded-lg text-center font-medium">
            Resolved
          </div>
        )}
      </motion.div>

      {/* Stake Modal */}
      {showStakeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowStakeModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl p-6 w-full max-w-md glass-effect"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-semibold text-white mb-4">Place Your Stake</h3>
            
            <div className="mb-4">
              <label className="block text-white/80 text-sm font-medium mb-2">
                Choose Outcome
              </label>
              <div className="grid gap-2">
                {bet.outcomeOptions.map((outcome) => (
                  <label
                    key={outcome}
                    className="flex items-center p-3 bg-white/5 rounded-lg border border-white/10 cursor-pointer hover:bg-white/10 transition-colors duration-200"
                  >
                    <input
                      type="radio"
                      name="outcome"
                      value={outcome}
                      checked={selectedOutcome === outcome}
                      onChange={(e) => setSelectedOutcome(e.target.value)}
                      className="mr-3"
                    />
                    <span className="text-white">{outcome}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-white/80 text-sm font-medium mb-2">
                Stake Amount (USDC)
              </label>
              <input
                type="number"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors duration-200"
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowStakeModal(false)}
                className="flex-1 btn-secondary py-3 rounded-lg font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleStake}
                disabled={!selectedOutcome || !stakeAmount}
                className="flex-1 btn-primary py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Stake
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
