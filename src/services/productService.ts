import api from './api';
import type { Product } from '../types';

interface IProduct {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export const productService = {
  getProducts: async (skip = 0, limit = 30, category?: string | null): Promise<IProduct> => {
    const url = category
      ? `/products/category/${category}?limit=${limit}&skip=${skip}`
      : `/products?limit=${limit}&skip=${skip}`;
    const response = await api.get<IProduct>(url);
    return response.data;
  },
  getCategories: async (): Promise<string[]> => {
    const response = await api.get<string[]>('/products/category-list');
    return response.data;
  },
  searchProducts: async (query: string): Promise<IProduct> => {
    const response = await api.get<IProduct>(`/products/search?q=${query}`);
    return response.data;
  },
  getProductById: async (id: number): Promise<Product> => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },
};
