'use client';

import type { RolePermission } from '@/interface/rolePermission.interface';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface RolePermissionsTableProps {
  rolePermissions: RolePermission[];
  onEdit: (rolePermission: RolePermission) => void;
  onDelete: (rolePermission: RolePermission) => void;
}

const statusColors = {
  active: 'bg-green-500/10 text-green-500 border-green-500/20',
  inactive: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
};

export function RolePermissionsTable({
  rolePermissions,
  onEdit,
  onDelete,
}: RolePermissionsTableProps) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Role Name
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Description
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                Permissions
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                Status
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rolePermissions.map((rolePermission) => (
              <tr
                key={rolePermission.id}
                className="transition-colors hover:bg-muted/50"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <span className="text-sm font-semibold text-primary">
                        {rolePermission.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()
                          .slice(0, 2)}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">
                        {rolePermission.name}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="max-w-xs text-sm text-muted-foreground">
                    {rolePermission.description || 'No description'}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <Badge
                    variant="outline"
                    className="border-primary/20 bg-primary/10 text-primary"
                  >
                    {rolePermission.permissions.length} permissions
                  </Badge>
                </td>
                <td className="px-6 py-4 text-center">
                  <Badge
                    className={`border ${statusColors[rolePermission.status]}`}
                  >
                    {rolePermission.status}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onEdit(rolePermission)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => onDelete(rolePermission)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
