import { useState } from 'react';
import type { RolePermission } from '@/interface/rolePermission.interface';

const mockRolePermissions: RolePermission[] = [
  {
    id: '1',
    name: 'Super Admin',
    description: 'Full access to all system features and settings',
    permissions: [
      'players.view',
      'players.create',
      'players.edit',
      'players.delete',
      'teams.view',
      'teams.create',
      'teams.edit',
      'teams.delete',
      'matches.view',
      'matches.create',
      'matches.edit',
      'matches.delete',
      'tournaments.view',
      'tournaments.create',
      'tournaments.edit',
      'tournaments.delete',
      'venues.view',
      'venues.create',
      'venues.edit',
      'venues.delete',
      'roles.view',
      'roles.create',
      'roles.edit',
      'roles.delete',
    ],
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Manager',
    description: 'Can manage most resources but cannot delete critical data',
    permissions: [
      'players.view',
      'players.create',
      'players.edit',
      'teams.view',
      'teams.create',
      'teams.edit',
      'matches.view',
      'matches.create',
      'matches.edit',
      'tournaments.view',
      'tournaments.create',
      'tournaments.edit',
      'venues.view',
      'venues.create',
      'venues.edit',
    ],
    status: 'active',
    createdAt: '2024-01-16T10:00:00Z',
    updatedAt: '2024-01-16T10:00:00Z',
  },
  {
    id: '3',
    name: 'Editor',
    description: 'Can edit content but cannot create new major entities',
    permissions: [
      'players.view',
      'players.edit',
      'teams.view',
      'teams.edit',
      'matches.view',
      'matches.edit',
      'tournaments.view',
      'tournaments.edit',
      'venues.view',
      'venues.edit',
    ],
    status: 'active',
    createdAt: '2024-01-17T10:00:00Z',
    updatedAt: '2024-01-17T10:00:00Z',
  },
  {
    id: '4',
    name: 'Scorer',
    description: 'Specialized role for updating match scores',
    permissions: [
      'matches.view',
      'matches.edit',
      'players.view',
      'teams.view',
      'tournaments.view',
    ],
    status: 'active',
    createdAt: '2024-01-19T10:00:00Z',
    updatedAt: '2024-01-19T10:00:00Z',
  },
  {
    id: '5',
    name: 'Viewer',
    description: 'Read-only access to all data',
    permissions: [
      'players.view',
      'teams.view',
      'matches.view',
      'tournaments.view',
      'venues.view',
    ],
    status: 'active',
    createdAt: '2024-01-18T10:00:00Z',
    updatedAt: '2024-01-18T10:00:00Z',
  },
];

export function useRolePermissions() {
  const [rolePermissions, setRolePermissions] =
    useState<RolePermission[]>(mockRolePermissions);

  const createRolePermission = (
    rolePermission: Omit<RolePermission, 'id' | 'createdAt' | 'updatedAt'>,
  ) => {
    const newRolePermission: RolePermission = {
      ...rolePermission,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setRolePermissions([...rolePermissions, newRolePermission]);
    return newRolePermission;
  };

  const updateRolePermission = (
    id: string,
    updates: Partial<RolePermission>,
  ) => {
    setRolePermissions(
      rolePermissions.map((rp) =>
        rp.id === id
          ? { ...rp, ...updates, updatedAt: new Date().toISOString() }
          : rp,
      ),
    );
  };

  const deleteRolePermission = (id: string) => {
    setRolePermissions(rolePermissions.filter((rp) => rp.id !== id));
  };

  const getRolePermissionById = (id: string) => {
    return rolePermissions.find((rp) => rp.id === id);
  };

  return {
    rolePermissions,
    createRolePermission,
    updateRolePermission,
    deleteRolePermission,
    getRolePermissionById,
  };
}
