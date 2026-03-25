import React, { useEffect, useState, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
  setCategories,
  setSelectedCategory,
  setPagination,
} from '../features/productSlice';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import { ChevronLeft, ChevronRight, Search, Loader2 } from 'lucide-react';

const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, categories, selectedCategory, skip, limit, total, loading, error } =
    useAppSelector((state) => state.products);
  const [searchTerm, setSearchTerm] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await productService.getCategories();
        dispatch(setCategories(data));
      } catch (err: any) {
        console.error('Failed to load categories', err);
      }
    };
    loadCategories();
  }, [dispatch]);

  useEffect(() => {
    const loadProducts = async () => {
      dispatch(fetchProductsStart());
      try {
        const data = await productService.getProducts(skip, limit, selectedCategory);
        dispatch(fetchProductsSuccess(data));
      } catch (err: any) {
        dispatch(fetchProductsFailure(err.message || 'Failed to fetch products'));
      }
    };
    loadProducts();
  }, [dispatch, skip, limit, selectedCategory]);

  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(skip / limit) + 1;

  const handlePageChange = (newPage: number) => {
    dispatch(setPagination({ skip: (newPage - 1) * limit, limit }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category: string | null) => {
    dispatch(setSelectedCategory(category));
  };

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-6 mb-8 items-center justify-between">
        <div className="relative flex items-center group w-full flex-1 max-w-4xl">
          <button
            onClick={() => scroll('left')}
            className="absolute -left-4 z-10 p-1 rounded-full bg-white shadow-md border border-gray-100 text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block"
          >
            <ChevronLeft className="h-5 w-5 cursor-pointer" />
          </button>

          <div
            ref={scrollRef}
            className="flex items-center gap-2 overflow-x-auto pb-1 w-full no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <button
              onClick={() => handleCategoryChange(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === null
                ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors capitalize ${selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
              >
                {category.replace('-', ' ')}
              </button>
            ))}
          </div>

          <button
            onClick={() => scroll('right')}
            className="absolute -right-4 z-10 p-1 rounded-full bg-white shadow-md border border-gray-100 text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block"
          >
            <ChevronRight className="h-5 w-5 cursor-pointer" />
          </button>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-gray-800"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
          <p className="text-gray-500 font-medium">Loading products...</p>
        </div>
      ) : error ? (
        <div className="text-center py-24">
          <p className="text-red-600 font-medium">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500"
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {filteredItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 transition-colors text-gray-600"
              >
                <ChevronLeft className="h-5 w-5 cursor-pointer" />
              </button>

              <div className="flex items-center gap-1">
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  let pageNum = currentPage;
                  if (currentPage <= 3) pageNum = i + 1;
                  else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                  else pageNum = currentPage - 2 + i;

                  if (pageNum < 1 || pageNum > totalPages) return null;

                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`h-10 w-10 rounded-lg text-sm font-bold transition-colors ${currentPage === pageNum
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                        }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 transition-colors text-gray-600"
              >
                <ChevronRight className="h-5 w-5 cursor-pointer" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default HomePage;
