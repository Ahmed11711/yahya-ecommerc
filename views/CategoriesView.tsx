
import React, { useState } from 'react';
import { Category, Product } from '../types';

interface CategoriesViewProps {
  categories: Category[];
  products: Product[];
  onProductClick: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}

const CategoriesView: React.FC<CategoriesViewProps> = ({ categories, products, onProductClick, onAddToCart }) => {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(p => {
    const matchesCat = selectedCat === 'all' || p.categoryId === selectedCat;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="flex flex-col md:flex-row gap-8 animate-in slide-in-from-bottom-4 duration-500">
      <aside className="w-full md:w-64 space-y-8">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
          <div className="space-y-2">
            <button 
              onClick={() => setSelectedCat('all')}
              className={`w-full text-left px-4 py-2 rounded-xl text-sm font-semibold transition-all ${selectedCat === 'all' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              All Products
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`w-full text-left px-4 py-2 rounded-xl text-sm font-semibold transition-all ${selectedCat === cat.id ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                <span className="mr-2">{cat.icon}</span> {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-indigo-900 p-6 rounded-3xl text-white">
           <p className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-2">New Season</p>
           <h4 className="text-xl font-black mb-4">Get 20% OFF on all Gadgets</h4>
           <button className="text-xs font-bold bg-white text-indigo-900 px-4 py-2 rounded-full uppercase tracking-widest">Shop Now</button>
        </div>
      </aside>

      <div className="flex-1 space-y-6">
        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
           <div className="flex-1 relative">
              <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <input 
                type="text" 
                placeholder="Search within these products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-gray-700"
              />
           </div>
           <select className="bg-gray-50 border-none rounded-2xl px-6 py-3 text-sm font-bold text-gray-500 cursor-pointer outline-none">
              <option>Sort: Popular</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
           </select>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 border-b-4 hover:border-b-indigo-500">
                <div 
                  className="aspect-square relative overflow-hidden cursor-pointer"
                  onClick={() => onProductClick(product)}
                >
                  <img src={product.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-6">
                  <h4 className="font-black text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors line-clamp-1">{product.name}</h4>
                  <p className="text-gray-400 text-xs font-bold uppercase mb-4">TechHub Solutions</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-gray-900">${product.price.toFixed(2)}</span>
                    <button 
                      onClick={() => onAddToCart(product)}
                      className="bg-gray-900 text-white p-3 rounded-2xl hover:bg-indigo-600 transition-all shadow-lg active:scale-90"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6v6m0 0v6m0-6h6m-6 0H6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-gray-200">
             <div className="text-6xl mb-4">🔍</div>
             <h3 className="text-xl font-bold text-gray-900">No products found</h3>
             <p className="text-gray-500">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoriesView;
