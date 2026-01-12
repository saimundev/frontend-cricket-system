import { z } from 'zod';

export const rolePermissionSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'Role name must be at least 2 characters' }),
  description: z.string().optional(),
  permissions: z
    .array(z.string())
    .min(1, { message: 'At least one permission is required' }),
  status: z.enum(['active', 'inactive'], {
    required_error: 'Status is required',
  }),
});

export type RolePermissionSchema = z.infer<typeof rolePermissionSchema>;
