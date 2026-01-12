'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, Search, Users as UsersIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { UsersTable } from '@/components/users-table';
import { UserModal } from '@/components/user-modal';
import { useUsers } from '@/hooks/useUsers';
import type { User } from '@/interface/user.interface';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { useToast } from '@/hooks/use-toast';

export default function AdminsPage() {
  const { users, createUser, updateUser, deleteUser } = useUsers();
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    userId: string;
    userName: string;
  }>({ isOpen: false, userId: '', userName: '' });

  const handleCreate = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (user: User) => {
    setDeleteConfirm({
      isOpen: true,
      userId: user.id,
      userName: user.name,
    });
  };

  const handleDeleteConfirm = () => {
    deleteUser(deleteConfirm.userId);
    toast({
      title: 'Admin deleted',
      description: `${deleteConfirm.userName} has been successfully removed.`,
    });
    setDeleteConfirm({ isOpen: false, userId: '', userName: '' });
  };

  const handleSave = (
    userData: Omit<User, 'id' | 'createdAt' | 'lastActive'>,
  ) => {
    if (editingUser) {
      updateUser(editingUser.id, userData);
      toast({
        title: 'Admin updated',
        description: `${userData.name} has been successfully updated.`,
      });
    } else {
      createUser(userData);
      toast({
        title: 'Admin created',
        description: `${userData.name} has been successfully added.`,
      });
    }
    setIsModalOpen(false);
  };

  // Filter users based on search query
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.roleName?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Calculate statistics
  const stats = {
    total: users.length,
    active: users.filter((u) => u.status === 'active').length,
    inactive: users.filter((u) => u.status === 'inactive').length,
  };

  return (
    <div>
      <main>
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admins</h1>
            <p className="mt-1 text-muted-foreground">
              Manage admin users and assign roles (Editor, Viewer, Manager,
              etc.)
            </p>
          </div>
          <Button onClick={handleCreate} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Admin
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2">
              <UsersIcon className="h-4 w-4 text-muted-foreground" />
              <div className="text-sm font-medium text-muted-foreground">
                Total Admins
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
                Active Admins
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
                Inactive Admins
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
              placeholder="Search admins by name, email, or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <UsersIcon className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              {searchQuery ? 'No admins found' : 'No admins yet'}
            </h3>
            <p className="mb-4 text-sm text-muted-foreground">
              {searchQuery
                ? 'Try adjusting your search terms'
                : 'Add your first admin to start managing your team'}
            </p>
            {!searchQuery && (
              <Button onClick={handleCreate} className="gap-2">
                <Plus className="h-4 w-4" />
                Add First Admin
              </Button>
            )}
          </div>
        ) : (
          <UsersTable
            users={filteredUsers}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
          />
        )}
      </main>

      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        user={editingUser}
      />

      <ConfirmDialog
        open={deleteConfirm.isOpen}
        onCancel={() =>
          setDeleteConfirm({ isOpen: false, userId: '', userName: '' })
        }
        onConfirm={handleDeleteConfirm}
        title="Delete Admin"
        description={`Are you sure you want to delete "${deleteConfirm.userName}"? This action cannot be undone.`}
      />
    </div>
  );
}
