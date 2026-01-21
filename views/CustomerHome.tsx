
import React from 'react';
import { Product, Category } from '../types';

interface CustomerHomeProps {
  products: Product[];
  categories: Category[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const CustomerHome: React.FC<CustomerHomeProps> = ({ products, categories, onProductClick, onAddToCart }) => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-indigo-900 text-white p-8 md:p-16">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">Discover Extraordinary Products From Multiple Brands</h1>
          <p className="text-lg text-indigo-100 mb-8">One single checkout for everything you love. Experience the future of multi-vendor shopping.</p>
          <button className="bg-white text-indigo-900 px-8 py-3 rounded-full font-bold hover:bg-indigo-50 transition-colors shadow-lg">
            Shop New Arrivals
          </button>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
           <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="#4F46E5" d="M47.1,-62.1C59.9,-53.8,68.5,-38.7,73.1,-22.8C77.7,-6.8,78.2,10.2,72.4,25.3C66.6,40.4,54.5,53.6,39.9,62.2C25.3,70.8,8.2,74.8,-8.7,73.4C-25.7,71.9,-42.6,65,-55.8,53C-69,40.9,-78.6,23.7,-80.7,5.5C-82.7,-12.7,-77.4,-31.9,-65.4,-45.1C-53.5,-58.3,-34.9,-65.6,-17.1,-68.9C0.8,-72.1,23.3,-71.4,47.1,-62.1Z" transform="translate(100 100)" />
           </svg>
        </div>
      </section>

      {/* Categories Bar */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Explore Categories</h2>
          <button className="text-indigo-600 font-semibold hover:text-indigo-700">View All</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className="group cursor-pointer bg-white p-6 rounded-2xl border border-gray-100 hover:border-indigo-300 transition-all hover:shadow-md text-center">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
              <h3 className="font-semibold text-gray-800">{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Trending Now</h2>
          <div className="flex space-x-2">
            <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-100 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-100 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
              <div 
                className="relative aspect-square overflow-hidden cursor-pointer"
                onClick={() => onProductClick(product)}
              >
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:text-red-500 transition-colors">
                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </button>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 
                    className="font-bold text-gray-900 cursor-pointer hover:text-indigo-600 line-clamp-1"
                    onClick={() => onProductClick(product)}
                  >
                    {product.name}
                  </h3>
                  <div className="flex items-center text-yellow-400">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    <span className="text-xs font-semibold ml-1 text-gray-500">{product.rating}</span>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2 h-10">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="flex items-center justify-center p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CustomerHome;
