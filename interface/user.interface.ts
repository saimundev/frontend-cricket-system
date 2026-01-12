export interface User {
  id: string;
  name: string;
  email: string;
  roleId: string;
  roleName?: string; // Populated for display
  status: 'active' | 'inactive';
  lastActive?: string;
  createdAt: string;
}
