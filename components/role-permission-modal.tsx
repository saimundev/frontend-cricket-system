'use client';

import type React from 'react';
import type { RolePermission } from '@/interface/rolePermission.interface';
import { PERMISSION_MODULES } from '@/interface/rolePermission.interface';
import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';

interface RolePermissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (rolePermission: RolePermission) => void;
  rolePermission: RolePermission | null;
}

export function RolePermissionModal({
  isOpen,
  onClose,
  onSave,
  rolePermission,
}: RolePermissionModalProps) {
  const [formData, setFormData] = useState<Partial<RolePermission>>({
    name: '',
    description: '',
    permissions: [],
    status: 'active',
  });

  useEffect(() => {
    if (rolePermission) {
      setFormData(rolePermission);
    } else {
      setFormData({
        name: '',
        description: '',
        permissions: [],
        status: 'active',
      });
    }
  }, [rolePermission, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("formData",formData)
    if (formData.permissions && formData.permissions.length > 0) {
      onSave(formData as RolePermission);
    }
  };
  
  const handlePermissionToggle = (permissionValue: string) => {
    console.log('permissionValue', permissionValue);
    const currentPermissions = formData.permissions || [];
    const isSelected = currentPermissions.includes(permissionValue);

    if (isSelected) {
      setFormData({
        ...formData,
        permissions: currentPermissions.filter((p) => p !== permissionValue),
      });
    } else {
      setFormData({
        ...formData,
        permissions: [...currentPermissions, permissionValue],
      });
    }
  };

  const handleModuleToggle = (moduleName: string) => {
    const module = PERMISSION_MODULES.find((m) => m.name === moduleName);
    if (!module) return;

    const modulePermissions = module.permissions.map((p) => p.value);
    const currentPermissions = formData.permissions || [];
    const allSelected = modulePermissions.every((p) =>
      currentPermissions.includes(p),
    );

    if (allSelected) {
      setFormData({
        ...formData,
        permissions: currentPermissions.filter(
          (p) => !modulePermissions.includes(p),
        ),
      });
    } else {
      const newPermissions = [
        ...currentPermissions,
        ...modulePermissions.filter((p) => !currentPermissions.includes(p)),
      ];
      setFormData({
        ...formData,
        permissions: newPermissions,
      });
    }
  };

  const isModuleFullySelected = (moduleName: string) => {
    const module = PERMISSION_MODULES.find((m) => m.name === moduleName);
    if (!module) return false;

    const modulePermissions = module.permissions.map((p) => p.value);
    const currentPermissions = formData.permissions || [];
    return modulePermissions.every((p) => currentPermissions.includes(p));
  };

  const isModulePartiallySelected = (moduleName: string) => {
    const module = PERMISSION_MODULES.find((m) => m.name === moduleName);
    if (!module) return false;

    const modulePermissions = module.permissions.map((p) => p.value);
    const currentPermissions = formData.permissions || [];
    const selectedCount = modulePermissions.filter((p) =>
      currentPermissions.includes(p),
    ).length;

    return selectedCount > 0 && selectedCount < modulePermissions.length;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-hidden sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>
            {rolePermission ? 'Edit Role' : 'Add New Role'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Role Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., Tournament Manager"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: 'active' | 'inactive') =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Brief description of this role"
              rows={3}
            />
          </div>

          <div className="space-y-3">
            <Label>Permissions</Label>
            <ScrollArea className="h-[300px] rounded-lg border border-border bg-muted/50 p-4">
              <div className="space-y-6">
                {PERMISSION_MODULES.map((module) => (
                  <div key={module.name} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id={`module-${module.name}`}
                        checked={isModuleFullySelected(module.name)}
                        onCheckedChange={() => handleModuleToggle(module.name)}
                        className={
                          isModulePartiallySelected(module.name)
                            ? 'data-[state=checked]:bg-primary/50'
                            : ''
                        }
                      />
                      <Label
                        htmlFor={`module-${module.name}`}
                        className="cursor-pointer text-base font-semibold text-foreground"
                      >
                        {module.label}
                      </Label>
                    </div>
                    <div className="ml-6 grid gap-2 sm:grid-cols-2">
                      {module.permissions.map((permission) => (
                        <div
                          key={permission.id}
                          className="flex items-center gap-2"
                        >
                          <Checkbox
                            id={permission.id}
                            checked={formData.permissions?.includes(
                              permission.value,
                            )}
                            onCheckedChange={() =>
                              handlePermissionToggle(permission.value)
                            }
                          />
                          <Label
                            htmlFor={permission.id}
                            className="cursor-pointer text-sm text-muted-foreground"
                          >
                            {permission.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            {formData.permissions && formData.permissions.length === 0 && (
              <p className="text-sm text-destructive">
                Please select at least one permission
              </p>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                !formData.permissions || formData.permissions.length === 0
              }
            >
              {rolePermission ? 'Update Role' : 'Add Role'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
