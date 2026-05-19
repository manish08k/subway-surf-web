import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Subway Surfers Clone',
  description: 'A 3D endless runner game built with React Three Fiber',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ height: '100%', overflow: 'hidden' }}>
      <body style={{ height: '100%', overflow: 'hidden', background: 'black', margin: 0 }}>
        <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative' }}>
          {children}
        </div>
      </body>
    </html>
  );
}
