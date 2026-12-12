import { create } from 'zustand';
import { User } from '@/types';

interface ProfileState {
  profile: User | null;
  setProfile: (profile: User | null) => void;
  updateProfile: (partial: Partial<User>) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
  updateProfile: (partial) =>
    set((state) => ({ profile: state.profile ? { ...state.profile, ...partial } : null })),
}));
