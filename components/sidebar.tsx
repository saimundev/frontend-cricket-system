'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Trophy,
  Users,
  UserCircle,
  Calendar,
  Radio,
  Settings,
  MapPin,
  BarChart3,
  CreditCard,
  Zap,
  User,
  Shield,
} from 'lucide-react';

const navigation = [
  {
    name: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
    permission: 'dashboard.view',
  },
  {
    name: 'Tournaments',
    href: '/tournaments',
    icon: Trophy,
    permission: 'tournaments.view',
  },
  {
    name: 'Teams',
    href: '/teams',
    icon: Users,
    permission: 'teams.view',
  },
  {
    name: 'Players',
    href: '/players',
    icon: UserCircle,
    permission: 'players.view',
  },
  {
    name: 'Matches',
    href: '/matches',
    icon: Calendar,
    permission: 'matches.view',
  },
  {
    name: 'Venues',
    href: '/venue',
    icon: MapPin,
    permission: 'venues.view',
  },
  {
    name: 'Points Table',
    href: '/point-table',
    icon: BarChart3,
    permission: 'points.view',
  },
  {
    name: 'Live Score',
    href: '/live-score-public',
    icon: Radio,
    permission: 'live.view',
  },
  {
    name: 'Live Score Admin',
    href: '/live-score-admin',
    icon: Settings,
    permission: 'live.manage',
  },
  {
    name: 'Role Permissions',
    href: '/role-permissions',
    icon: Shield,
    permission: 'roles.view',
  },
  {
    name: 'Admins',
    href: '/admins',
    icon: Users,
    permission: 'admins.view',
  },
  {
    name: 'Payment History',
    href: '/payment-history',
    icon: CreditCard,
    permission: 'payments.view',
  },
  {
    name: 'Subscription',
    href: '/subscription',
    icon: Zap,
    permission: 'subscription.view',
  },
  {
    name: 'Profile',
    href: '/profile',
    icon: User,
    // profile always visible
  },
];

import { useLogout } from '@/components/auth/hooks/useLogout';
import { useAppQuery } from '@/hooks/useAppQuery';
import { usePermission } from '@/hooks/usePermission';

export function Sidebar() {
  const pathname = usePathname();
  const { can, isLoading } = usePermission();
  const { logout } = useLogout();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-sidebar-border bg-sidebar">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Trophy className="h-6 w-6 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-sidebar-foreground">
              Cricket Manager
            </span>
            <span className="text-xs text-muted-foreground">
              Tournament System
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {navigation
            // .filter((item) => (item.permission ? can(item.permission) : true))
            .map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/50',
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent/50 px-3 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              AD
            </div>
            <div className="flex-1 text-sm">
              <div className="font-medium text-sidebar-foreground">
                Admin User
              </div>
              <div className="text-xs text-muted-foreground">
                admin@cricket.com
              </div>
            </div>
          </div>
          <button
            onClick={logout}
            className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" x2="9" y1="12" y2="12" />
            </svg>
            Log Out
          </button>
        </div>
      </div>
    </aside>
  );
}
