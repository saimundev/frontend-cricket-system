import { z } from 'zod';

export const userSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  roleId: z.string().min(1, { message: 'Role is required' }),
  status: z.enum(['active', 'inactive'], {
    required_error: 'Status is required',
  }),
});

export type UserSchema = z.infer<typeof userSchema>;
