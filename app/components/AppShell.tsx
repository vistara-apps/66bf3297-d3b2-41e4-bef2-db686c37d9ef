'use client';

import { ReactNode } from 'react';
import { Dice1, Plus, Menu, BarChart3 } from 'lucide-react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-gradient-main relative overflow-hidden floating-elements">
      {/* Header */}
      <header className="glass-effect border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
                <Dice1 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">BetBase</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <button className="text-white/80 hover:text-white transition-colors duration-200 flex items-center space-x-2">
                <BarChart3 className="w-4 h-4" />
                <span>Markets</span>
              </button>
              <button className="text-white/80 hover:text-white transition-colors duration-200">
                History
              </button>
              <button className="btn-secondary px-4 py-2 rounded-lg flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Create Bet</span>
              </button>
            </nav>

            {/* Wallet Connection */}
            <div className="flex items-center space-x-4">
              <ConnectWallet className="btn-primary px-4 py-2 rounded-lg" />
              <button className="md:hidden p-2 text-white">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        {children}
      </main>

      {/* Floating decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-12 h-12 bg-gradient-to-r from-pink-400 to-yellow-500 rounded-full opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
    </div>
  );
}
