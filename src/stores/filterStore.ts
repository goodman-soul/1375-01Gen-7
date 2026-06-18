import { create } from 'zustand';
import type { FilterState, FilterCategory } from '@/types';

interface FilterStore extends FilterState {
  activeCategory: FilterCategory;
  setActiveCategory: (category: FilterCategory) => void;
  setKiln: (value: string | null) => void;
  setGlaze: (value: string | null) => void;
  setShape: (value: string | null) => void;
  setProcess: (value: string | null) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterStore>((set) => ({
  activeCategory: 'all',
  kiln: null,
  glaze: null,
  shape: null,
  process: null,
  setActiveCategory: (category) => set({ activeCategory: category }),
  setKiln: (value) => set({ kiln: value }),
  setGlaze: (value) => set({ glaze: value }),
  setShape: (value) => set({ shape: value }),
  setProcess: (value) => set({ process: value }),
  resetFilters: () => set({
    kiln: null,
    glaze: null,
    shape: null,
    process: null,
    activeCategory: 'all'
  }),
}));
