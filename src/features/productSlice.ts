import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../types';

interface ProductState {
  items: Product[];
  categories: string[];
  total: number;
  skip: number;
  limit: number;
  loading: boolean;
  error: string | null;
  selectedCategory: string | null;
}

const initialState: ProductState = {
  items: [],
  categories: [],
  total: 0,
  skip: 0,
  limit: 30,
  loading: false,
  error: null,
  selectedCategory: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    fetchProductsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchProductsSuccess: (state, action: PayloadAction<{ products: Product[]; total: number; skip: number; limit: number }>) => {
      state.loading = false;
      state.items = action.payload.products;
      state.total = action.payload.total;
      state.skip = action.payload.skip;
      state.limit = action.payload.limit;
    },
    fetchProductsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    setCategories: (state, action: PayloadAction<string[]>) => {
      state.categories = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategory = action.payload;
      state.skip = 0; // Reset pagination when category changes
    },
    setPagination: (state, action: PayloadAction<{ skip: number; limit: number }>) => {
      state.skip = action.payload.skip;
      state.limit = action.payload.limit;
    },
  },
});

export const {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
  setCategories,
  setSelectedCategory,
  setPagination
} = productSlice.actions;
export default productSlice.reducer;
