import { useMemo } from 'react';
import { useAppQuery } from '@/hooks/useAppQuery';

export function usePermission() {
  const { data, isLoading } = useAppQuery({
    queryKey: ['get-role-permissions'],
    url: '/role',
  });

  const getPermissions = data?.data?.flatMap((role: any) => role.permissions) ?? [];

  const permissions = useMemo(() => new Set<string>(getPermissions), [data]);

  const can = (...required: string[]) => {
    if (isLoading) return false;
    if (!required.length) return true;

    return required.some((p) => {
      if (permissions.has(p)) return true;
      if (permissions.has('*')) return true;

      // wildcard: players.*
      const module = p.split('.').slice(0, -1).join('.');
      return permissions.has(`${module}.*`);
    });
  };

  return {
    can,
    permissions,
    isLoading,
  };
}
