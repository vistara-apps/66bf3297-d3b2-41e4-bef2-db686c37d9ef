export interface User {
  userId: string;
  username: string;
  createdAt: Date;
}

export interface Bet {
  betId: string;
  creatorId: string;
  description: string;
  outcomeOptions: string[];
  status: 'open' | 'in_progress' | 'resolved';
  startTime: Date;
  endTime: Date;
  creationFeePaid: number;
  winningOutcome?: string;
  totalStaked: number;
  participantCount: number;
}

export interface Stake {
  stakeId: string;
  betId: string;
  userId: string;
  chosenOutcome: string;
  amount: number;
  isWinner?: boolean;
  payoutTimestamp?: Date;
}

export type BetStatus = 'open' | 'in_progress' | 'resolved';

export interface BettingStats {
  totalBets: number;
  activeBets: number;
  totalVolume: number;
  winRate: number;
}
