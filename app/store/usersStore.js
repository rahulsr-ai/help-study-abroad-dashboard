// store/usersStore.js

import { create } from "zustand";
import axios from "axios";

export const useUsersStore = create((set, get) => ({
  users: [],
  total: 0,
  limit: 10,
  skip: 0,
  loading: false,
  error: null,

  async fetchUsers(params) {
    const current = get();
    const limit = params?.limit ?? current.limit;
    const skip = params?.skip ?? current.skip;

    set({ loading: true, error: null });

    try {
      const res = await axios.get(
        `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
      ); // [web:47]
      const data = res.data;

      set({
        users: data.users ?? [],
        total: data.total ?? 0,
        limit: data.limit ?? limit,
        skip: data.skip ?? skip,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
        error: "Failed to fetch users",
      });
    }
  },
}));
