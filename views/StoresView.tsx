
import React from 'react';
import { Store } from '../types';

interface StoresViewProps {
  stores: Store[];
  onStoreClick: (storeId: string) => void;
}

const StoresView: React.FC<StoresViewProps> = ({ stores, onStoreClick }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-4">Our Verified Partners</h1>
        <p className="text-gray-500 font-medium">Browse products directly from your favorite brands and local artisans. Every vendor is vetted for quality and reliability.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stores.map(store => (
          <div 
            key={store.id} 
            className="group bg-white rounded-[40px] border border-gray-100 p-8 hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 cursor-pointer flex flex-col items-center text-center"
            onClick={() => onStoreClick(store.id)}
          >
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-indigo-600 rounded-3xl blur-2xl opacity-0 group-hover:opacity-10 transition-opacity" />
              <img src={store.logo} alt={store.name} className="w-32 h-32 rounded-[32px] object-cover border-8 border-gray-50 group-hover:scale-105 transition-transform duration-500" />
            </div>
            
            <h3 className="text-2xl font-black text-gray-900 mb-2">{store.name}</h3>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400">
                 {[1,2,3,4,5].map(i => (
                   <svg key={i} className={`w-4 h-4 ${i <= Math.round(store.rating) ? 'fill-current' : 'text-gray-200 fill-current'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                 ))}
              </div>
              <span className="text-xs font-bold text-gray-400">({store.totalSales}+ Sales)</span>
            </div>

            <p className="text-gray-500 text-sm font-medium mb-8 line-clamp-2">{store.description}</p>
            
            <button className="w-full bg-gray-50 text-gray-900 py-4 rounded-2xl font-black text-sm uppercase tracking-widest group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
               Visit Store
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoresView;
