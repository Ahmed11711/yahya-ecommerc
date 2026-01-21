
import React, { useState } from 'react';
import { User, Address, Product } from '../types';

interface CustomerProfileProps {
  user: User;
  wishlist: Product[];
  onNavigate: (view: string) => void;
  onRemoveFromWishlist: (productId: string) => void;
}

const CustomerProfile: React.FC<CustomerProfileProps> = ({ user, wishlist, onNavigate, onRemoveFromWishlist }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'wishlist' | 'addresses'>('details');

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex items-center gap-6">
        <img src={user.avatar} className="w-24 h-24 rounded-full border-4 border-white shadow-xl" alt="" />
        <div>
          <h1 className="text-3xl font-black text-gray-900">{user.name}</h1>
          <p className="text-gray-500 font-medium">{user.email}</p>
          <span className="inline-block mt-2 px-3 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase rounded-full tracking-widest">Premium Member</span>
        </div>
      </div>

      <div className="flex gap-2 border-b border-gray-100 overflow-x-auto no-scrollbar">
        {[
          { id: 'details', label: 'My Details', icon: '👤' },
          { id: 'wishlist', label: 'Wishlist', icon: '❤️' },
          { id: 'addresses', label: 'Addresses', icon: '📍' },
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-4 text-sm font-bold flex items-center gap-2 transition-all border-b-2 ${activeTab === tab.id ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
          >
            <span>{tab.icon}</span> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'details' && (
        <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                 <label className="block text-[10px] font-black uppercase text-gray-400 mb-2">Full Name</label>
                 <input type="text" defaultValue={user.name} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 font-bold text-gray-700" />
              </div>
              <div>
                 <label className="block text-[10px] font-black uppercase text-gray-400 mb-2">Email Address</label>
                 <input type="email" defaultValue={user.email} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 font-bold text-gray-700" />
              </div>
           </div>
           <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">Update Profile</button>
        </section>
      )}

      {activeTab === 'wishlist' && (
        <section className="space-y-4">
          {wishlist.length > 0 ? (
            wishlist.map(p => (
              <div key={p.id} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6 group">
                <img src={p.images[0]} className="w-20 h-20 rounded-2xl object-cover" alt="" />
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{p.name}</h4>
                  <p className="text-indigo-600 font-black">${p.price.toFixed(2)}</p>
                </div>
                <div className="flex gap-2">
                   <button className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-xl font-bold text-sm hover:bg-indigo-600 hover:text-white transition-all">Add to Cart</button>
                   <button 
                    onClick={() => onRemoveFromWishlist(p.id)}
                    className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                   >
                     <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                   </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-gray-200">
               <p className="text-gray-500 font-bold">Your wishlist is lonely. Add some products!</p>
               <button onClick={() => onNavigate('home')} className="mt-4 text-indigo-600 font-black uppercase tracking-widest text-xs underline">Start Browsing</button>
            </div>
          )}
        </section>
      )}

      {activeTab === 'addresses' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-indigo-50 p-8 rounded-3xl border-2 border-indigo-200 flex flex-col items-center justify-center cursor-pointer hover:bg-indigo-100 transition-all text-indigo-400">
              <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6v6m0 0v6m0-6h6m-6 0H6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="font-black text-xs uppercase tracking-widest">Add New Address</span>
           </div>
           <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative group">
              <span className="absolute top-4 right-4 bg-emerald-100 text-emerald-700 text-[8px] font-black uppercase px-2 py-0.5 rounded-full">Default</span>
              <h4 className="font-black text-gray-900 mb-2">Home (Primary)</h4>
              <p className="text-sm text-gray-500 leading-relaxed">123 Market St, Suite 400<br/>San Francisco, CA 94103</p>
              <button className="mt-4 text-xs font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">Edit Address</button>
           </div>
        </section>
      )}
    </div>
  );
};

export default CustomerProfile;
