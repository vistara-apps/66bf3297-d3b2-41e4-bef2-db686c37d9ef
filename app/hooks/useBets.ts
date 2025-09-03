'use client';

import { useState, useEffect } from 'react';
import { Bet, Stake, BettingStats } from '../types';

// Mock data for demonstration
const mockBets: Bet[] = [
  {
    betId: '1',
    creatorId: 'user1',
    description: 'Will Bitcoin reach $100k by end of 2024?',
    outcomeOptions: ['Yes', 'No'],
    status: 'open',
    startTime: new Date(),
    endTime: new Date('2024-12-31'),
    creationFeePaid: 1,
    totalStaked: 2500,
    participantCount: 12,
  },
  {
    betId: '2',
    creatorId: 'user2',
    description: 'Next Super Bowl winner prediction',
    outcomeOptions: ['Chiefs', 'Bills', '49ers', 'Eagles'],
    status: 'open',
    startTime: new Date(),
    endTime: new Date('2024-02-11'),
    creationFeePaid: 2,
    totalStaked: 1800,
    participantCount: 8,
  },
  {
    betId: '3',
    creatorId: 'user3',
    description: 'Will Base have 10M+ active users by Q2 2024?',
    outcomeOptions: ['Yes', 'No'],
    status: 'in_progress',
    startTime: new Date('2024-01-01'),
    endTime: new Date('2024-06-30'),
    creationFeePaid: 1.5,
    totalStaked: 5000,
    participantCount: 25,
  },
];

const mockStats: BettingStats = {
  totalBets: 156,
  activeBets: 23,
  totalVolume: 45300,
  winRate: 68.5,
};

export const useBets = () => {
  const [bets, setBets] = useState<Bet[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<BettingStats | null>(null);

  useEffect(() => {
    // Simulate API call
    const fetchBets = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setBets(mockBets);
      setStats(mockStats);
      setLoading(false);
    };

    fetchBets();
  }, []);

  const createBet = async (betData: Partial<Bet>) => {
    // Simulate bet creation
    const newBet: Bet = {
      betId: Date.now().toString(),
      creatorId: 'current-user',
      status: 'open',
      startTime: new Date(),
      totalStaked: 0,
      participantCount: 0,
      creationFeePaid: 2,
      ...betData,
    } as Bet;

    setBets(prev => [newBet, ...prev]);
    return newBet;
  };

  const stakeBet = async (betId: string, outcome: string, amount: number) => {
    // Simulate staking
    setBets(prev => prev.map(bet => 
      bet.betId === betId 
        ? { 
            ...bet, 
            totalStaked: bet.totalStaked + amount,
            participantCount: bet.participantCount + 1
          }
        : bet
    ));
  };

  const resolveBet = async (betId: string, winningOutcome: string) => {
    setBets(prev => prev.map(bet => 
      bet.betId === betId 
        ? { ...bet, status: 'resolved' as const, winningOutcome }
        : bet
    ));
  };

  return {
    bets,
    loading,
    stats,
    createBet,
    stakeBet,
    resolveBet,
  };
};
