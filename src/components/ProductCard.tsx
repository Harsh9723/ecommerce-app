import React from 'react';
import type { Product } from '../types';
import { useAppDispatch } from '../app/hooks';
import { addItem } from '../features/cartSlice';
import { Star, ShoppingCart, Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useAppDispatch();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addItem(product));
  };

  return (
    <div className="group flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleAddToCart}
            className="p-2 rounded-full bg-white shadow-lg text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
            title="Add to Cart"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
        {product.discountPercentage > 0 && (
          <div className="absolute top-2 left-2 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
            -{Math.round(product.discountPercentage)}%
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-center gap-1 mb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          {product.category}
        </div>
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-1">
          {product.title}
        </h3>

        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center text-yellow-400">
            <Star className="h-3 w-3 fill-current" />
            <span className="ml-1 text-xs font-medium text-gray-600">{product.rating}</span>
          </div>
          <span className="text-xs text-gray-400">•</span>
          <span className="text-xs text-gray-500">{product.stock} in stock</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.discountPercentage > 0 && (
              <span className="text-xs text-gray-400 line-through">
                ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 text-xs font-bold hover:bg-blue-600 hover:text-white transition-all duration-200"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
