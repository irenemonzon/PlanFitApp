import client from './client';
import type { User } from '../types';

export interface ProfilePatch {
  level?: User['level'];
  goal?: User['goal'];
  equipment_access?: string[];
}

export const profileApi = {
  get: () => client.get<User>('/profile').then((r) => r.data),
  patch: (data: ProfilePatch) => client.patch<User>('/profile', data).then((r) => r.data),
};
