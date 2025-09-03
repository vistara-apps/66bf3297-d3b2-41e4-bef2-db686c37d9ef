import './globals.css';
import { Providers } from './providers';

export const metadata = {
  title: 'BetBase - Stake, predict, and win on Base',
  description: 'A Base mini-app allowing users to create, stake, and resolve peer-to-peer bets with transparent on-chain execution.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
