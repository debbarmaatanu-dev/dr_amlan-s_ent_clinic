import type {StateCreator} from 'zustand';
import type {AppState} from './appStore';

/** The signed-in admin. The session itself lives in httpOnly cookies. */
export type AdminUser = {email: string};

export type AdminSliceType = {
  user: AdminUser | null;
  authInitialized: boolean;
  setUser: (user: AdminUser | null) => void;
  setAuthInitialized: (initialized: boolean) => void;
};

export const createAdminSlice: StateCreator<
  AppState,
  [['zustand/immer', never]],
  [],
  AdminSliceType
> = set => ({
  user: null,
  authInitialized: false,
  setUser: (user: AdminUser | null) => {
    set(state => {
      state.user = user; // ✅ mutate directly — immer handles it
      state.authInitialized = true; // Mark auth as initialized when user state is set
    });
  },
  setAuthInitialized: (initialized: boolean) => {
    set(state => {
      state.authInitialized = initialized;
    });
  },
});
