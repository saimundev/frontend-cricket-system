import type React from 'react';
import { Sidebar } from '@/components/sidebar';
import { Navbar } from '@/components/navbar';
import { Suspense } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { RouteGuard } from '@/components/RouteGuard';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 pl-64">
        <Navbar />
        <main className="p-6">
          <Suspense fallback={<div>Loading...</div>}>
            {/* <RouteGuard> */}
            {children}
            {/* </RouteGuard> */}
            <Analytics />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
