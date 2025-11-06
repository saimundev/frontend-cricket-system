import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { StatCard } from '@/components/stat-card';
import { RecentActivity } from '@/components/recent-activity';
import { TopTeamsChart } from '@/components/top-teams-chart';
import { Trophy, Users, UserCircle, Radio } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 pl-64">
        <Navbar />
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="mt-1 text-muted-foreground">
              Welcome to Cricket Tournament Management System
            </p>
          </div>

          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Tournaments"
              value={12}
              icon={Trophy}
              trend={{ value: 8.2, isPositive: true }}
            />
            <StatCard
              title="Total Teams"
              value={48}
              icon={Users}
              trend={{ value: 12.5, isPositive: true }}
            />
            <StatCard
              title="Total Players"
              value={576}
              icon={UserCircle}
              trend={{ value: 5.3, isPositive: true }}
            />
            <StatCard
              title="Ongoing Matches"
              value={3}
              icon={Radio}
              className="border-primary/20"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <TopTeamsChart />
            <RecentActivity />
          </div>
        </main>
      </div>
    </div>
  );
}
