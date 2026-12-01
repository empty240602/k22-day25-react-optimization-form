import { create } from "zustand";

export const useProductStore = create((set) => ({
  searchText: "",
  filter: "all",
  favoriteIds: [],
  sort: "default",
  priceFilter: "all",
  category: "all",
  setSearchText: (text) => {
    set({ searchText: text });
  },
  setFilter: (filter) => {
    set({ filter });
  },
  toggleFavorite: (id) => {
    set((state) => {
      const isFavorite = state.favoriteIds.includes(id);

      return {
        favoriteIds: isFavorite
          ? state.favoriteIds.filter((item) => item !== id)
          : [...state.favoriteIds, id],
      };
    });
  },
  setSort: (sort) => {
    set({ sort });
  },
  setPriceFilter: (priceFilter) => {
    set({ priceFilter });
  },
  setCategoryFilter: (category) => {
    set({ category });
  },
}));
