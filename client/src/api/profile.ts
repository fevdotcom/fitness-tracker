import api from './index';
import { ProfileInput } from '@/lib/validation';
import { User, DietTargets } from '@/types';

export const profileAPI = {
  get: () => api.get<{ user: User }>('/profile'),
  update: (data: Partial<ProfileInput>) => api.put<{ user: User }>('/profile', data),
  dietTargets: () => api.get<{ data: DietTargets }>('/profile/diet-targets'),
};
