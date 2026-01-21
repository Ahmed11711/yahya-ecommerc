
import React, { useState } from 'react';
import { UserRole, User, Country } from '../types';
import { COUNTRIES } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onNavigate: (view: string) => void;
  currentView: string;
  cartCount: number;
  onCountryChange: (countryCode: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onNavigate, currentView, cartCount, onCountryChange }) => {
  const isAdmin = user?.role === UserRole.ADMIN;
  const isVendor = user?.role === UserRole.VENDOR;
  const isCustomer = user?.role === UserRole.CUSTOMER || !user;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCountryOpen, setIsCountryOpen] = useState(false);

  const activeCountry = COUNTRIES.find(c => c.code === user?.selectedCountry) || COUNTRIES[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfd]">
      {/* Top Banner with Country Selector */}
      <div className="bg-gray-900 text-white py-2 text-[10px] font-black uppercase tracking-[0.2em]">
         <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
            <span className="hidden sm:inline">Free Global Shipping on orders over $500</span>
            <div className="relative">
               <button 
                 onClick={() => setIsCountryOpen(!isCountryOpen)}
                 className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
               >
                 <span>Deliver to:</span>
                 <span className="text-white">{activeCountry.flag} {activeCountry.name}</span>
                 <svg className={`w-3 h-3 transition-transform ${isCountryOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
               </button>
               {isCountryOpen && (
                 <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-2xl z-50 p-2 text-gray-900">
                    {COUNTRIES.map(c => (
                      <button 
                        key={c.code}
                        onClick={() => { onCountryChange(c.code); setIsCountryOpen(false); }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-lg flex items-center gap-3 transition-colors"
                      >
                        <span className="text-base">{c.flag}</span>
                        <span className="text-xs font-bold">{c.name}</span>
                      </button>
                    ))}
                 </div>
               )}
            </div>
         </div>
      </div>

      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div 
              className="flex items-center cursor-pointer group" 
              onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}
            >
              <div className="bg-indigo-600 p-2.5 rounded-2xl text-white shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <span className="ml-3 text-2xl font-black text-gray-900 tracking-tighter">OmniMarket</span>
            </div>

            <div className="hidden lg:flex flex-1 max-w-lg mx-12">
               <div className="relative w-full group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors">
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <input 
                    type="text" 
                    placeholder="Search products or stores..." 
                    className="w-full bg-gray-50 border-none rounded-2xl pl-12 pr-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-100 outline-none transition-all placeholder:text-gray-400"
                  />
               </div>
            </div>

            <nav className="hidden lg:flex space-x-1 items-center">
              {isCustomer && (
                <>
                  <button onClick={() => onNavigate('home')} className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${currentView === 'home' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>SHOP</button>
                  <button onClick={() => onNavigate('stores')} className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${currentView === 'stores' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>VENDORS</button>
                  <button onClick={() => onNavigate('categories')} className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${currentView === 'categories' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>CATEGORIES</button>
                  <button onClick={() => onNavigate('orders')} className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${currentView === 'orders' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>ORDERS</button>
                </>
              )}
              {isAdmin && (
                <button onClick={() => onNavigate('admin-dash')} className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${currentView === 'admin-dash' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>DASHBOARD</button>
              )}
              {isVendor && (
                <button onClick={() => onNavigate('vendor-dash')} className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${currentView === 'vendor-dash' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>VENDOR PANEL</button>
              )}
            </nav>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => onNavigate('cart')}
                className="p-3 text-gray-400 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all relative"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 inline-flex items-center justify-center px-2 py-1 text-[10px] font-black leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-indigo-600 rounded-full border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <div 
                className="flex items-center gap-3 pl-4 border-l border-gray-100 cursor-pointer group"
                onClick={() => onNavigate(isVendor ? 'vendor-profile' : 'profile')}
              >
                <div className="relative">
                   <img src={user?.avatar || 'https://picsum.photos/seed/guest/50/50'} alt="Profile" className="w-10 h-10 rounded-2xl border-2 border-white shadow-md group-hover:scale-105 transition-transform" />
                </div>
                <div className="hidden sm:block text-left">
                   <p className="text-xs font-black text-gray-900 leading-tight group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{user?.name || 'Guest'}</p>
                   <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{user?.role || 'LOGIN'}</p>
                </div>
              </div>

              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-gray-400"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 p-4 space-y-2">
             <button onClick={() => {onNavigate('home'); setIsMobileMenuOpen(false);}} className="w-full text-left px-4 py-3 rounded-xl font-black text-xs text-gray-600 uppercase tracking-widest">Home</button>
             <button onClick={() => {onNavigate('stores'); setIsMobileMenuOpen(false);}} className="w-full text-left px-4 py-3 rounded-xl font-black text-xs text-gray-600 uppercase tracking-widest">Vendors</button>
             <button onClick={() => {onNavigate('categories'); setIsMobileMenuOpen(false);}} className="w-full text-left px-4 py-3 rounded-xl font-black text-xs text-gray-600 uppercase tracking-widest">Categories</button>
             <button onClick={() => {onNavigate('orders'); setIsMobileMenuOpen(false);}} className="w-full text-left px-4 py-3 rounded-xl font-black text-xs text-gray-600 uppercase tracking-widest">My Orders</button>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-100 mt-20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center">
                <div className="bg-indigo-600 p-2 rounded-xl text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <span className="ml-3 text-xl font-black text-gray-900 tracking-tighter uppercase">OmniMarket</span>
              </div>
              <p className="text-gray-500 text-sm font-medium leading-relaxed max-w-xs">
                The world's leading decentralized marketplace. One cart, infinite possibilities. Empowering vendors and customers since 2024.
              </p>
            </div>
            <div>
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Marketplace</h3>
              <ul className="space-y-4">
                <li><button onClick={() => onNavigate('stores')} className="text-gray-600 hover:text-indigo-600 text-sm font-bold transition-colors">All Vendors</button></li>
                <li><button onClick={() => onNavigate('categories')} className="text-gray-600 hover:text-indigo-600 text-sm font-bold transition-colors">Browse Products</button></li>
                <li><button className="text-gray-600 hover:text-indigo-600 text-sm font-bold transition-colors">Sell on OmniMarket</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Support</h3>
              <ul className="space-y-4">
                <li><button className="text-gray-600 hover:text-indigo-600 text-sm font-bold transition-colors">Help Center</button></li>
                <li><button onClick={() => onNavigate('orders')} className="text-gray-600 hover:text-indigo-600 text-sm font-bold transition-colors">Track Order</button></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              &copy; {new Date().getFullYear()} OmniMarket Global Inc.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
