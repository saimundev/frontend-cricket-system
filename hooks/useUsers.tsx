import { useState } from 'react';
import type { User } from '@/interface/user.interface';
import { useRolePermissions } from './useRolePermissions';

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Saimun Islam',
    email: 'admin@cricket.com',
    roleId: '1', // Super Admin
    status: 'active',
    lastActive: '2024-02-20T10:30:00Z',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john@cricket.com',
    roleId: '2', // Manager
    status: 'active',
    lastActive: '2024-02-19T15:45:00Z',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '3',
    name: 'Jane Smith',
    email: 'jane@cricket.com',
    roleId: '4', // Scorer
    status: 'active',
    lastActive: '2024-02-20T09:15:00Z',
    createdAt: '2024-02-01T00:00:00Z',
  },
];

export function useUsers() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const { rolePermissions } = useRolePermissions();

  // Helper to enrich user with role name
  const getUsersWithRoles = () => {
    return users.map((user) => {
      const role = rolePermissions.find((r) => r.id === user.roleId);
      return { ...user, roleName: role?.name || 'Unknown Role' };
    });
  };

  const createUser = (
    userData: Omit<User, 'id' | 'createdAt' | 'lastActive'>,
  ) => {
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
    };
    setUsers([...users, newUser]);
    return newUser;
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, ...updates } : u)));
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return {
    users: getUsersWithRoles(),
    createUser,
    updateUser,
    deleteUser,
  };
}
