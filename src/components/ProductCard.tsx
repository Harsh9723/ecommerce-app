import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useAppDispatch } from '../app/hooks';
import { addItem } from '../features/cartSlice';
import { Star, ShoppingCart, Plus, Eye } from 'lucide-react';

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
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50 p-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain object-center group-hover:scale-110 transition-transform duration-500"
        />

        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <div className="bg-white p-3 rounded-full shadow-lg text-blue-600 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <Eye className="h-5 w-5" />
          </div>
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            onClick={handleAddToCart}
            className="p-2.5 rounded-full bg-white shadow-md text-blue-600 hover:bg-blue-600 hover:text-white transition-all active:scale-90"
            title="Add to Cart"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>

        {product.discountPercentage > 0 && (
          <div className="absolute top-3 left-3 rounded-lg bg-red-600 px-2.5 py-1 text-[10px] font-black text-white uppercase tracking-wider shadow-sm">
            -{Math.round(product.discountPercentage)}%
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[10px] font-bold text-blue-600 uppercase tracking-wider">
            {product.category.replace('-', ' ')}
          </span>
        </div>

        <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-2">
          {product.title}
        </h3>

        <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-md">
            <Star className="h-3 w-3 text-yellow-500 fill-current" />
            <span className="text-[11px] font-bold text-yellow-700">{product.rating}</span>
          </div>
          <span className="text-[11px] font-medium text-gray-400">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-xl font-black text-gray-900">${product.price.toFixed(2)}</span>
            {product.discountPercentage > 0 && (
              <span className="text-xs text-gray-400 line-through font-medium">
                ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
