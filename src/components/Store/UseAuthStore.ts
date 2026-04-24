import { create } from "zustand";
import {
  createJSONStorage,
  persist,
  type PersistOptions,
} from "zustand/middleware";

interface User {
  id: number;
  name: string;
  username?: string;
  email: string;
  role?: any;
  permissions?: any;
  is_baned?: boolean;
  role_id: number | string;
  image?: string;
  is_verified?: boolean;
  green_subscriptions?: any;
  zipcode?: string;
}

type AuthState = {
  token: string | null;
  user: User | null;
  rememberMe: boolean;
  setToken: (token: string | null, rememberMe?: boolean) => void;
  setUser: (user: User | null) => void;
  isLoggedIn: () => boolean;
  hasRole: (role: string) => boolean;
  logout: () => void;
};

type AuthPersist = (
  config: (set: any, get: any, api: any) => AuthState,
  options: PersistOptions<AuthState>,
) => (set: any, get: any, api: any) => AuthState;

const useUserStore = create<AuthState>()(
  (persist as AuthPersist)(
    (set, get) => ({
      token: null,
      user: null,
      rememberMe: false,

      setToken: (token, rememberMe = false) => set({ token, rememberMe }),
      setUser: (user) =>
        set((state: any) => ({ user: { ...state.user, ...user } })),

      isLoggedIn: () => !!get().token,
      hasRole: (role) => get().user?.role === role,

      logout: () => {
        set({ token: null, user: null, rememberMe: false });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state: AuthState) =>
        ({
          token: state.token,
          user: state.user,
          rememberMe: state.rememberMe,
        }) as any,
    },
  ),
);

export default useUserStore;
