'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const mockChartData = [
  { name: 'Mon', volume: 2400 },
  { name: 'Tue', volume: 1398 },
  { name: 'Wed', volume: 9800 },
  { name: 'Thu', volume: 3908 },
  { name: 'Fri', volume: 4800 },
  { name: 'Sat', volume: 3800 },
  { name: 'Sun', volume: 4300 },
];

export function BettingChart() {
  return (
    <div className="chart-container">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">Betting Markets</h3>
          <p className="text-white/60 text-sm">Weekly volume and activity overview</p>
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 bg-white/10 text-white/70 rounded-lg text-sm hover:bg-white/20 transition-colors duration-200">
            7D
          </button>
          <button className="px-3 py-1 bg-purple-500 text-white rounded-lg text-sm">
            30D
          </button>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mockChartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
            />
            <Bar 
              dataKey="volume" 
              fill="url(#gradient)" 
              radius={[4, 4, 0, 0]}
            />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-white/60 text-xs mb-1">Most Popular</p>
          <p className="text-white font-medium">Crypto Markets</p>
        </div>
        <div className="text-center">
          <p className="text-white/60 text-xs mb-1">Avg Bet</p>
          <p className="text-white font-medium">$45.20</p>
        </div>
        <div className="text-center">
          <p className="text-white/60 text-xs mb-1">Success Rate</p>
          <p className="text-white font-medium">68.5%</p>
        </div>
      </div>
    </div>
  );
}
