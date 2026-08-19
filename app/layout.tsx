import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hot Wheels Stock Monitor',
  description: 'Monitoring stok Hot Wheels Reguler/Basic',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
