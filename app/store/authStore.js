// store/authStore.js

import { create } from "zustand";

export const useAuthStore = create((set) => ({
  token: null,
  userName: null,
  setAuth: (token, userName) => set({ token, userName: userName ?? null }),
  clearAuth: () => set({ token: null, userName: null }),
}));
