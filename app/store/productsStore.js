// store/productsStore.js

import { create } from "zustand";
import axios from "axios";

export const useProductsStore = create((set, get) => ({
  products: [],
  total: 0,
  limit: 12,
  skip: 0,
  loading: false,
  error: null,
  searchQuery: "",
  category: "all",
  cache: {},

  async fetchProducts(params = {}) {
    const current = get();
    const limit = params.limit ?? current.limit;
    const skip = params.skip ?? current.skip;
    const q = params.q ?? current.searchQuery;
    const category = params.category ?? current.category;

    const cacheKey = JSON.stringify({ limit, skip, q, category });

    const cached = current.cache[cacheKey];
    if (cached) {
      set({
        ...cached,
        loading: false,
        error: null,
      });
      return;
    }

    set({ loading: true, error: null });

    try {
      let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

      if (q.trim() !== "") {
        url = `https://dummyjson.com/products/search?q=${encodeURIComponent(
          q
        )}&limit=${limit}&skip=${skip}`;
      }

      if (category !== "all") {
        url = `https://dummyjson.com/products/category/${encodeURIComponent(
          category
        )}?limit=${limit}&skip=${skip}`;
      }

      const res = await axios.get(url);
      const data = res.data;

      const stateUpdate = {
        products: data.products ?? [],
        total: data.total ?? 0,
        limit,
        skip,
        searchQuery: q,
        category,
      };

      set((prev) => ({
        ...prev,
        ...stateUpdate,
        loading: false,
        error: null,
        cache: {
          ...prev.cache,
          [cacheKey]: stateUpdate,
        },
      }));
    } catch (error) {
      console.error(error);
      set({
        loading: false,
        error: "Failed to fetch products",
      });
    }
  },

  setSearchQuery(q) {
    set({ searchQuery: q });
  },

  setCategory(category) {
    set({ category });
  },
}));
