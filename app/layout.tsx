import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PARTOSOLAR — International Solar Energy EPC',
  description: 'PARTOSOLAR delivers integrated solar energy solutions.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
