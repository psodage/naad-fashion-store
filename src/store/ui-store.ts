"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UIStore {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  isFilterDrawerOpen: boolean;
  recentlyViewed: string[];
  recentSearches: string[];
  setMobileMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setFilterDrawerOpen: (open: boolean) => void;
  addRecentlyViewed: (productId: string) => void;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      isMobileMenuOpen: false,
      isSearchOpen: false,
      isFilterDrawerOpen: false,
      recentlyViewed: [],
      recentSearches: [],

      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      setFilterDrawerOpen: (open) => set({ isFilterDrawerOpen: open }),

      addRecentlyViewed: (productId) =>
        set((state) => {
          const filtered = state.recentlyViewed.filter(
            (id) => id !== productId
          );
          return {
            recentlyViewed: [productId, ...filtered].slice(0, 12),
          };
        }),

      addRecentSearch: (query) =>
        set((state) => {
          const filtered = state.recentSearches.filter((q) => q !== query);
          return {
            recentSearches: [query, ...filtered].slice(0, 8),
          };
        }),

      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: "naad-ui",
      partialize: (state) => ({
        recentlyViewed: state.recentlyViewed,
        recentSearches: state.recentSearches,
      }),
    }
  )
);
