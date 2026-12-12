import api from './index';
import { ActivityInput } from '@/lib/validation';

export const activityAPI = {
  list: (startDate?: string, endDate?: string) =>
    api.get('/activities', { params: { startDate, endDate } }),
  getByDate: (date: string) => api.get(`/activities/${date}`),
  create: (data: ActivityInput) => api.post('/activities', data),
  update: (date: string, data: Partial<ActivityInput>) =>
    api.put(`/activities/${date}`, data),
  delete: (date: string) => api.delete(`/activities/${date}`),
};
