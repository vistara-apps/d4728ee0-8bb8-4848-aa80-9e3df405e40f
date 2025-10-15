import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Resume Builder - Base Mini App',
  description: 'AI-powered resume optimization and on-chain professional networking for Base',
  openGraph: {
    title: 'Resume Builder - Base Mini App',
    description: 'AI-powered resume optimization and on-chain professional networking',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="coinbase">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
