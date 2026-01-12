'use client';

import { usePathname } from 'next/navigation';
import { usePermission } from '@/hooks/usePermission';
import { routePermissions } from '@/constant/routePermissions';

export function RouteGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { can, isLoading } = usePermission();

  if (isLoading) return null;

  const requiredPermission = routePermissions[pathname];

  if (requiredPermission && !can(requiredPermission)) {
    return (
      <div className="flex h-screen items-center justify-center">
        <h1 className="text-xl font-semibold">403 | No Access</h1>
      </div>
    );
  }

  return <>{children}</>;
}
