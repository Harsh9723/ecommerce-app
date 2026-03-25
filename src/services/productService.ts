import api from './api';
import type { Product } from '../types';

interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export const productService = {
  getProducts: async (skip = 0, limit = 30, category?: string | null): Promise<ProductResponse> => {
    const url = category 
      ? `/products/category/${category}?limit=${limit}&skip=${skip}`
      : `/products?limit=${limit}&skip=${skip}`;
    const response = await api.get<ProductResponse>(url);
    return response.data;
  },
  getCategories: async (): Promise<string[]> => {
    const response = await api.get<string[]>('/products/categories');
    return response.data;
  },
  searchProducts: async (query: string): Promise<ProductResponse> => {
    const response = await api.get<ProductResponse>(`/products/search?q=${query}`);
    return response.data;
  },
};
