import type React from 'react';
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Analytics } from '@vercel/analytics/next';
import { Suspense } from 'react';
import './globals.css';
import ReactQueryProvider from '@/providers/ReactQueryProvider';
import { Sidebar } from '@/components/sidebar';
import { Navbar } from '@/components/navbar';

export const metadata: Metadata = {
  title: 'Cricket Tournament Manager',
  description: 'Manage cricket tournaments, teams, players, and live scores',
  generator: 'v0.app',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ReactQueryProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 pl-64">
              <Navbar />
              <main className="p-6">
                <Suspense fallback={<div>Loading...</div>}>
                  {children}
                  <Analytics />
                </Suspense>
              </main>
            </div>
          </div>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
