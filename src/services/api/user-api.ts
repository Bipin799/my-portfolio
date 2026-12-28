// third-party
import { apiClient } from '@/lib/axios';

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
}

interface UsersResponse {
  users: ManagedUser[];
}

export const userApi = {
  async getUsers(): Promise<ManagedUser[]> {
    const response = await apiClient.get<UsersResponse | ManagedUser[]>('/users');
    const users = Array.isArray(response.data) ? response.data : response.data.users;

    if (!Array.isArray(users)) {
      throw new Error('The users API returned an invalid response.');
    }

    return users;
  },
};
