// store/productsStore.js

import { create } from "zustand";
import axios from "axios";

// ✅ Products store with simple in‑memory caching using Zustand.
//    Idea: same (limit, skip, searchQuery, category) wali request ko
//    dubara API se fetch nahi karte, cache se return kar dete.
//    Isse unnecessary network calls kam hote hain aur UI faster feel hota hai.

export const useProductsStore = create((set, get) => ({
  products: [],
  total: 0,
  limit: 12,
  skip: 0,
  loading: false,
  error: null,
  searchQuery: "",
  category: "all",

  // cache: key -> { products, total, limit, skip, searchQuery, category }
  // Yeh per-session in‑memory cache hai (per browser tab, page reload pe reset).
  cache: {},

  async fetchProducts(params = {}) {
    const current = get();
    const limit = params.limit ?? current.limit;
    const skip = params.skip ?? current.skip;
    const q = params.q ?? current.searchQuery;
    const category = params.category ?? current.category;

    // 🔹 Caching strategy:
    // Har unique combination (limit, skip, q, category) ko JSON.stringify karke
    // ek cacheKey banaya gaya hai. Agar same query repeat hoti hai to
    // direct cache se state set karte hain, API call skip kar dete hain.
    const cacheKey = JSON.stringify({ limit, skip, q, category });

    const cached = current.cache[cacheKey];
    if (cached) {
      // 🔹 Why caching is useful:
      // - Same filters / page par wapas aane par data instantly mil jata hai
      // - API hit kam hote hain → bandwidth bachta hai
      // - Pagination + filters use karte time UI snappier lagta hai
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
        // 🔹 Naya result cache me bhi save karte hain, taaki future me reuse ho sake.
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
