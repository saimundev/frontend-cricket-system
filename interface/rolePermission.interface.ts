export interface RolePermission {
  id: string;
  name: string;
  description?: string;
  permissions: string[];
  status: 'active' | 'inactive';
  createdAt?: string;
  updatedAt?: string;
}

export interface PermissionModule {
  name: string;
  label: string;
  permissions: Permission[];
}

export interface Permission {
  id: string;
  label: string;
  value: string;
}

export const PERMISSION_MODULES: PermissionModule[] = [
  {
    name: 'players',
    label: 'Players',
    permissions: [
      { id: 'players.view', label: 'View Players', value: 'players.view' },
      {
        id: 'players.create',
        label: 'Create Players',
        value: 'players.create',
      },
      { id: 'players.edit', label: 'Edit Players', value: 'players.edit' },
      {
        id: 'players.delete',
        label: 'Delete Players',
        value: 'players.delete',
      },
    ],
  },
  {
    name: 'teams',
    label: 'Teams',
    permissions: [
      { id: 'teams.view', label: 'View Teams', value: 'teams.view' },
      { id: 'teams.create', label: 'Create Teams', value: 'teams.create' },
      { id: 'teams.edit', label: 'Edit Teams', value: 'teams.edit' },
      { id: 'teams.delete', label: 'Delete Teams', value: 'teams.delete' },
    ],
  },
  {
    name: 'matches',
    label: 'Matches',
    permissions: [
      { id: 'matches.view', label: 'View Matches', value: 'matches.view' },
      {
        id: 'matches.create',
        label: 'Create Matches',
        value: 'matches.create',
      },
      { id: 'matches.edit', label: 'Edit Matches', value: 'matches.edit' },
      {
        id: 'matches.delete',
        label: 'Delete Matches',
        value: 'matches.delete',
      },
    ],
  },
  {
    name: 'tournaments',
    label: 'Tournaments',
    permissions: [
      {
        id: 'tournaments.view',
        label: 'View Tournaments',
        value: 'tournaments.view',
      },
      {
        id: 'tournaments.create',
        label: 'Create Tournaments',
        value: 'tournaments.create',
      },
      {
        id: 'tournaments.edit',
        label: 'Edit Tournaments',
        value: 'tournaments.edit',
      },
      {
        id: 'tournaments.delete',
        label: 'Delete Tournaments',
        value: 'tournaments.delete',
      },
    ],
  },
  {
    name: 'venues',
    label: 'Venues',
    permissions: [
      { id: 'venues.view', label: 'View Venues', value: 'venues.view' },
      { id: 'venues.create', label: 'Create Venues', value: 'venues.create' },
      { id: 'venues.edit', label: 'Edit Venues', value: 'venues.edit' },
      { id: 'venues.delete', label: 'Delete Venues', value: 'venues.delete' },
    ],
  },
  {
    name: 'roles',
    label: 'Role Management',
    permissions: [
      { id: 'roles.view', label: 'View Roles', value: 'roles.view' },
      { id: 'roles.create', label: 'Create Roles', value: 'roles.create' },
      { id: 'roles.edit', label: 'Edit Roles', value: 'roles.edit' },
      { id: 'roles.delete', label: 'Delete Roles', value: 'roles.delete' },
    ],
  },
];
