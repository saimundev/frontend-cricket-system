'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, Search, Shield } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { RolePermissionsTable } from '@/components/role-permissions-table';
import { RolePermissionModal } from '@/components/role-permission-modal';
import { useRolePermissions } from '@/hooks/useRolePermissions';
import type { RolePermission } from '@/interface/rolePermission.interface';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { useToast } from '@/hooks/use-toast';

export default function RolePermissionsPage() {
  const {
    rolePermissions,
    createRolePermission,
    updateRolePermission,
    deleteRolePermission,
  } = useRolePermissions();

  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<RolePermission | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    roleId: string;
    roleName: string;
  }>({ isOpen: false, roleId: '', roleName: '' });

  const handleCreate = () => {
    setEditingRole(null);
    setIsModalOpen(true);
  };

  const handleEdit = (rolePermission: RolePermission) => {
    setEditingRole(rolePermission);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (role: RolePermission) => {
    setDeleteConfirm({
      isOpen: true,
      roleId: role.id,
      roleName: role.name,
    });
  };

  const handleDeleteConfirm = () => {
    deleteRolePermission(deleteConfirm.roleId);
    toast({
      title: 'Role deleted',
      description: `${deleteConfirm.roleName} has been successfully deleted.`,
    });
    setDeleteConfirm({ isOpen: false, roleId: '', roleName: '' });
  };

  const handleSave = (rolePermission: RolePermission) => {
    if (editingRole) {
      updateRolePermission(editingRole.id, rolePermission);
      toast({
        title: 'Role updated',
        description: `${rolePermission.name} has been successfully updated.`,
      });
    } else {
      createRolePermission(rolePermission);
      toast({
        title: 'Role created',
        description: `${rolePermission.name} has been successfully created.`,
      });
    }
    setIsModalOpen(false);
  };

  // Filter roles based on search query
  const filteredRoles = rolePermissions.filter(
    (role) =>
      role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.description?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Calculate statistics
  const stats = {
    total: rolePermissions.length,
    active: rolePermissions.filter((r) => r.status === 'active').length,
    inactive: rolePermissions.filter((r) => r.status === 'inactive').length,
  };

  return (
    <div>
      <main>
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Role Permissions
            </h1>
            <p className="mt-1 text-muted-foreground">
              Manage user roles and their permissions
            </p>
          </div>
          <Button onClick={handleCreate} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Role
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-muted-foreground" />
              <div className="text-sm font-medium text-muted-foreground">
                Total Roles
              </div>
            </div>
            <div className="mt-2 text-2xl font-bold text-foreground">
              {stats.total}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <div className="text-sm font-medium text-muted-foreground">
                Active Roles
              </div>
            </div>
            <div className="mt-2 text-2xl font-bold text-green-500">
              {stats.active}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-gray-500" />
              <div className="text-sm font-medium text-muted-foreground">
                Inactive Roles
              </div>
            </div>
            <div className="mt-2 text-2xl font-bold text-gray-500">
              {stats.inactive}
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search roles by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {filteredRoles.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <Shield className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              {searchQuery ? 'No roles found' : 'No roles yet'}
            </h3>
            <p className="mb-4 text-sm text-muted-foreground">
              {searchQuery
                ? 'Try adjusting your search terms'
                : 'Create your first role to get started with permission management'}
            </p>
            {!searchQuery && (
              <Button onClick={handleCreate} className="gap-2">
                <Plus className="h-4 w-4" />
                Create First Role
              </Button>
            )}
          </div>
        ) : (
          <RolePermissionsTable
            rolePermissions={filteredRoles}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
          />
        )}
      </main>

      <RolePermissionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        rolePermission={editingRole}
      />

      <ConfirmDialog
        open={deleteConfirm.isOpen}
        onCancel={() =>
          setDeleteConfirm({ isOpen: false, roleId: '', roleName: '' })
        }
        onConfirm={handleDeleteConfirm}
        title="Delete Role"
        description={`Are you sure you want to delete the role "${deleteConfirm.roleName}"? This action cannot be undone.`}
      />
    </div>
  );
}
