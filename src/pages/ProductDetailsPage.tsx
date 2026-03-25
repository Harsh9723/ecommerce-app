import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService } from '../services/productService';
import type { Product } from '../types';
import { useAppDispatch } from '../app/hooks';
import { addItem } from '../features/cartSlice';
import {
  Star,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Package,
  Tag,
  Info,
  ThumbsUp,
  ThumbsDown,
  Ruler,
  Scale,
  Barcode,
  Calendar,
  Box,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const dispatch = useAppDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await productService.getProductById(Number(id));
        setProduct(data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh] gap-4">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 font-medium">Loading product details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh] gap-4">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <p className="text-xl font-bold text-gray-800">{error}</p>
        <Link to="/" className="text-blue-600 hover:underline">Return to home</Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh] gap-4">
        <Package className="h-12 w-12 text-gray-400" />
        <p className="text-xl font-bold text-gray-800">Product not found.</p>
        <Link to="/" className="text-blue-600 hover:underline">Return to home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addItem(product));
  };

  const isLowStock = product.stock > 0 && product.stock <= 10;
  const isOutOfStock = product.stock === 0;

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-8 overflow-x-auto whitespace-nowrap pb-2">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span className="text-gray-300">/</span>
          <span className="capitalize">{product.category.replace('-', ' ')}</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-semibold truncate">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Image Gallery - Left Column (5/12) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-square w-full overflow-hidden rounded-3xl bg-gray-50 border border-gray-100 shadow-sm relative group">
              <img
                src={product.images[activeImage]}
                alt={product.title}
                className="h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
              />
              {product.discountPercentage > 0 && (
                <div className="absolute top-6 left-6 bg-red-600 text-white text-sm font-black px-3 py-1.5 rounded-full shadow-lg">
                  -{Math.round(product.discountPercentage)}% OFF
                </div>
              )}
            </div>
            
            {product.images.length > 1 && (
              <div className="grid grid-cols-5 gap-3">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                      activeImage === index 
                        ? 'border-blue-600 ring-2 ring-blue-100 shadow-md' 
                        : 'border-transparent hover:border-gray-300 grayscale hover:grayscale-0'
                    }`}
                  >
                    <img src={img} alt={`${product.title} ${index + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Basic Info & Buy - Right Column (7/12) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 uppercase tracking-wider">
                  {product.brand}
                </span>
                <span className="text-gray-300">•</span>
                <span className="text-sm font-medium text-gray-500 capitalize">{product.category.replace('-', ' ')}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 leading-tight">
                {product.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1 rounded-full">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-bold text-yellow-700">{product.rating}</span>
                  <span className="text-xs text-yellow-600 font-medium">({product.reviews.length} reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${isOutOfStock ? 'bg-red-500' : isLowStock ? 'bg-orange-500' : 'bg-green-500'}`}></div>
                  <span className={`text-sm font-bold ${isOutOfStock ? 'text-red-600' : isLowStock ? 'text-orange-600' : 'text-green-600'}`}>
                    {product.availabilityStatus}
                    {isLowStock && ` - Only ${product.stock} left!`}
                  </span>
                </div>
                <div className="text-sm font-medium text-gray-400">SKU: {product.sku}</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 mb-8">
              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-5xl font-black text-gray-900">${product.price.toFixed(2)}</span>
                {product.discountPercentage > 0 && (
                  <div className="flex flex-col">
                    <span className="text-lg text-gray-400 line-through font-medium">
                      ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                    </span>
                    <span className="text-sm text-red-600 font-bold italic">You save ${( (product.price / (1 - product.discountPercentage / 100)) - product.price).toFixed(2)}!</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className="flex-1 flex items-center justify-center gap-3 rounded-2xl bg-blue-600 px-8 py-4 text-lg font-bold text-white hover:bg-blue-700 active:scale-95 transition-all shadow-xl shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
                >
                  <ShoppingCart className="h-6 w-6" />
                  {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                </button>
                <div className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-2xl text-xs font-medium text-gray-500">
                  Min. Order: {product.minimumOrderQuantity}
                </div>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="p-2 bg-blue-50 rounded-xl">
                  <Truck className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Shipping</h4>
                  <p className="text-xs font-bold text-gray-800">{product.shippingInformation}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="p-2 bg-purple-50 rounded-xl">
                  <ShieldCheck className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Warranty</h4>
                  <p className="text-xs font-bold text-gray-800">{product.warrantyInformation}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="p-2 bg-green-50 rounded-xl">
                  <Box className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Returns</h4>
                  <p className="text-xs font-bold text-gray-800">{product.returnPolicy}</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map(tag => (
                <span key={tag} className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gray-100 text-gray-600 text-xs font-bold hover:bg-gray-200 cursor-default transition-colors">
                  <Tag className="h-3 w-3" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Info Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-gray-200 gap-8 mb-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-4 text-sm font-black uppercase tracking-widest transition-all relative ${
                activeTab === 'description' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              Description
              {activeTab === 'description' && <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-t-full"></div>}
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-4 text-sm font-black uppercase tracking-widest transition-all relative ${
                activeTab === 'specs' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              Specifications
              {activeTab === 'specs' && <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-t-full"></div>}
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 text-sm font-black uppercase tracking-widest transition-all relative ${
                activeTab === 'reviews' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              Reviews ({product.reviews.length})
              {activeTab === 'reviews' && <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-t-full"></div>}
            </button>
          </div>

          <div className="min-h-75">
            {activeTab === 'description' && (
              <div className="max-w-3xl animate-fadeIn">
                <p className="text-lg text-gray-600 leading-relaxed mb-6">{product.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                    <h4 className="flex items-center gap-2 font-black text-blue-900 mb-4">
                      <CheckCircle2 className="h-5 w-5 text-blue-600" />
                      Product Highlights
                    </h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2 text-sm text-blue-800">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0"></span>
                        Premium quality from {product.brand}
                      </li>
                      <li className="flex items-start gap-2 text-sm text-blue-800">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0"></span>
                        High customer rating of {product.rating}/5
                      </li>
                      <li className="flex items-start gap-2 text-sm text-blue-800">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0"></span>
                        Includes {product.warrantyInformation}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-fadeIn">
                <div className="space-y-6">
                  <h4 className="text-xl font-black text-gray-900 flex items-center gap-2">
                    <Info className="h-5 w-5 text-blue-600" />
                    Physical Specs
                  </h4>
                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-500 font-medium flex items-center gap-2">
                        <Ruler className="h-4 w-4" /> Dimensions
                      </span>
                      <span className="text-gray-900 font-bold">
                        {product.dimensions.width} x {product.dimensions.height} x {product.dimensions.depth} cm
                      </span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-500 font-medium flex items-center gap-2">
                        <Scale className="h-4 w-4" /> Weight
                      </span>
                      <span className="text-gray-900 font-bold">{product.weight} kg</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-500 font-medium flex items-center gap-2">
                        <Barcode className="h-4 w-4" /> Barcode
                      </span>
                      <span className="text-gray-900 font-bold font-mono">{product.meta.barcode}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xl font-black text-gray-900 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    Metadata
                  </h4>
                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-500 font-medium">Created At</span>
                      <span className="text-gray-900 font-bold">{new Date(product.meta.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-500 font-medium">Last Updated</span>
                      <span className="text-gray-900 font-bold">{new Date(product.meta.updatedAt).toLocaleDateString()}</span>
                    </div>
                    <div className="mt-6">
                       <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">QR Code</h5>
                       <div className="h-24 w-24 border p-2 rounded-xl bg-white shadow-sm">
                          <img src={product.meta.qrCode} alt="QR Code" className="h-full w-full object-contain" />
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-8 animate-fadeIn">
                <div className="flex flex-col md:flex-row gap-8 items-start mb-12 bg-gray-50 p-8 rounded-3xl">
                  <div className="text-center md:border-r md:pr-12 border-gray-200">
                    <div className="text-6xl font-black text-gray-900 mb-2">{product.rating}</div>
                    <div className="flex items-center justify-center gap-1 text-yellow-400 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                      ))}
                    </div>
                    <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Average Rating</div>
                  </div>
                  <div className="flex-1 space-y-3 w-full">
                    <h4 className="font-black text-gray-900 mb-4">Review Summary</h4>
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = product.reviews.filter(r => r.rating === stars).length;
                      const percentage = (count / product.reviews.length) * 100;
                      return (
                        <div key={stars} className="flex items-center gap-4">
                          <span className="text-xs font-bold text-gray-600 w-12">{stars} Stars</span>
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${percentage}%` }}></div>
                          </div>
                          <span className="text-xs font-bold text-gray-400 w-8">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {product.reviews.map((review, index) => (
                    <div key={index} className="flex flex-col p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-linear-to-br from-blue-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-md shadow-blue-100">
                            {review.reviewerName.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 leading-tight">{review.reviewerName}</h4>
                            <div className="flex items-center gap-2">
                              <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-current' : ''}`} />
                                ))}
                              </div>
                              <span className="text-[10px] text-gray-400 font-bold">{new Date(review.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                        {review.rating >= 4 ? (
                          <div className="p-2 bg-green-50 rounded-full text-green-600">
                            <ThumbsUp className="h-4 w-4" />
                          </div>
                        ) : review.rating <= 2 ? (
                          <div className="p-2 bg-red-50 rounded-full text-red-600">
                            <ThumbsDown className="h-4 w-4" />
                          </div>
                        ) : null}
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed italic">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;