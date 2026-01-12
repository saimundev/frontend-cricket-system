import { useState, useEffect } from 'react';
import { useRolePermissions } from './useRolePermissions';

// Mock current user - simulating a Super Admin logged in
const MOCK_CURRENT_USER = {
  id: '1',
  name: 'Saimun Islam',
  email: 'admin@cricket.com',
  roleId: '1', // Super Admin Role ID
};

export function useAuth() {
  const { getRolePermissionById } = useRolePermissions();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [permissions, setPermissions] = useState<string[]>([]);

  useEffect(() => {
    // Simulate fetching current user
    setCurrentUser(MOCK_CURRENT_USER);

    const role = getRolePermissionById(MOCK_CURRENT_USER.roleId);
    if (role) {
      setPermissions(role.permissions);
    }
  }, [getRolePermissionById]);

  const hasPermission = (permission: string) => {
    return permissions.includes(permission);
  };

  const hasAnyPermission = (permissionList: string[]) => {
    return permissionList.some((p) => permissions.includes(p));
  };

  const hasAllPermissions = (permissionList: string[]) => {
    return permissionList.every((p) => permissions.includes(p));
  };

  return {
    currentUser,
    permissions,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    isAuthenticated: !!currentUser,
  };
}
