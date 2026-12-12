import { create } from 'zustand';
import { ActivityLog } from '@/types';

interface ActivityState {
  activities: ActivityLog[];
  setActivities: (activities: ActivityLog[]) => void;
  addActivity: (activity: ActivityLog) => void;
  updateActivity: (id: string, partial: Partial<ActivityLog>) => void;
}

export const useActivityStore = create<ActivityState>((set) => ({
  activities: [],
  setActivities: (activities) => set({ activities }),
  addActivity: (activity) =>
    set((state) => ({ activities: [activity, ...state.activities] })),
  updateActivity: (id, partial) =>
    set((state) => ({
      activities: state.activities.map((a) =>
        a._id === id ? { ...a, ...partial } : a,
      ),
    })),
}));
