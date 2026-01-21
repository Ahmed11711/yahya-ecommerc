
import React, { useState, useCallback } from 'react';
import Layout from './components/Layout';
import CustomerHome from './views/CustomerHome';
import CartView from './views/CartView';
import CategoriesView from './views/CategoriesView';
import StoresView from './views/StoresView';
import OrderHistoryView from './views/OrderHistoryView';
import CustomerProfile from './views/CustomerProfile';
import AdminDashboard from './views/AdminDashboard';
import VendorDashboard from './views/VendorDashboard';
import VendorProfile from './views/VendorProfile';
import { User, UserRole, Product, CartItem, Store, WithdrawalRequest, MasterOrder, OrderStatus } from './types';
import { MOCK_USER, PRODUCTS, CATEGORIES, STORES, MOCK_WITHDRAWALS } from './constants';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(MOCK_USER);
  const [currentView, setCurrentView] = useState<string>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  
  // App state
  const [allStores, setAllStores] = useState<Store[]>(STORES);
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(MOCK_WITHDRAWALS);
  const [userOrders, setUserOrders] = useState<MasterOrder[]>([
    {
      id: 'ord-1',
      customerId: 'u1',
      totalAmount: 698.99,
      status: OrderStatus.PROCESSING,
      paymentMethod: 'ONLINE',
      shippingAddress: '123 Market St, San Francisco, CA',
      createdAt: 'Oct 24, 2023',
      subOrders: [
        {
          id: 'sub-1',
          masterOrderId: 'ord-1',
          storeId: 's1',
          items: [{ id: 'i1', productId: 'p1', productName: 'Wireless Headphones', price: 299.99, quantity: 1, storeId: 's1' }],
          totalAmount: 299.99,
          commissionAmount: 30,
          vendorNetProfit: 269.99,
          status: OrderStatus.SHIPPED,
          createdAt: 'Oct 24, 2023'
        }
      ]
    }
  ]);

  const switchRole = (role: UserRole) => {
    if (role === UserRole.CUSTOMER) {
      setCurrentUser(MOCK_USER);
      setCurrentView('home');
    } else if (role === UserRole.ADMIN) {
      setCurrentUser({ id: 'admin1', name: 'Super Admin', email: 'admin@omnimarket.com', role: UserRole.ADMIN, avatar: 'https://picsum.photos/seed/admin/200/200', selectedCountry: currentUser?.selectedCountry });
      setCurrentView('admin-dash');
    } else {
      setCurrentUser({ id: 'v1', name: 'Tech Hub Vendor', email: 'vendor@techhub.com', role: UserRole.VENDOR, vendorId: 'v1', avatar: 'https://picsum.photos/seed/v1/200/200', selectedCountry: currentUser?.selectedCountry });
      setCurrentView('vendor-dash');
    }
  };

  const handleCountryChange = (countryCode: string) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, selectedCountry: countryCode });
      alert(`Country changed to ${countryCode}. Shipping rates and currency updated.`);
    }
  };

  const handleAddToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => item.productId === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
        );
      }
      return [...prev, { productId: product.id, product, quantity: 1, storeId: product.storeId }];
    });
    alert(`Added ${product.name} to cart!`);
  }, []);

  const handleToggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) return prev.filter(p => p.id !== product.id);
      return [...prev, product];
    });
  };

  const handleStoreSelect = (storeId: string) => {
    setSelectedStoreId(storeId);
    setCurrentView('categories');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <CustomerHome 
            products={PRODUCTS} 
            categories={CATEGORIES} 
            onProductClick={(p) => { setSelectedProduct(p); setCurrentView('product-detail'); }}
            onAddToCart={handleAddToCart}
          />
        );
      case 'stores':
        return (
          <StoresView 
            stores={allStores} 
            onStoreClick={handleStoreSelect}
          />
        );
      case 'categories':
        const filteredProducts = selectedStoreId 
          ? PRODUCTS.filter(p => p.storeId === selectedStoreId)
          : PRODUCTS;
        return (
          <div className="space-y-6">
            {selectedStoreId && (
              <div className="bg-indigo-600 text-white p-6 rounded-[32px] flex items-center justify-between shadow-xl">
                 <div className="flex items-center gap-4">
                    <img src={allStores.find(s => s.id === selectedStoreId)?.logo} className="w-12 h-12 rounded-xl object-cover" alt="" />
                    <div>
                       <h2 className="text-xl font-black uppercase tracking-tight">Browsing Store: {allStores.find(s => s.id === selectedStoreId)?.name}</h2>
                       <p className="text-xs text-indigo-200 font-bold">Showing all products from this vendor</p>
                    </div>
                 </div>
                 <button onClick={() => setSelectedStoreId(null)} className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-[10px] font-black transition-colors">Clear Filter</button>
              </div>
            )}
            <CategoriesView 
              categories={CATEGORIES} 
              products={filteredProducts} 
              onProductClick={(p) => { setSelectedProduct(p); setCurrentView('product-detail'); }} 
              onAddToCart={handleAddToCart}
            />
          </div>
        );
      case 'orders':
        return <OrderHistoryView orders={userOrders} />;
      case 'profile':
        return (
          <CustomerProfile 
            user={currentUser!} 
            wishlist={wishlist} 
            onNavigate={setCurrentView} 
            onRemoveFromWishlist={(id) => setWishlist(prev => prev.filter(p => p.id !== id))}
          />
        );
      case 'cart':
        return (
          <CartView 
            items={cart} 
            onUpdateQuantity={(id, delta) => setCart(prev => prev.map(i => i.productId === id ? {...i, quantity: Math.max(1, i.quantity + delta)} : i))} 
            onRemoveItem={(id) => setCart(prev => prev.filter(i => i.productId !== id))} 
            onCheckout={() => { alert("Proceeding to multi-vendor checkout summary..."); setCart([]); setCurrentView('home'); }}
          />
        );
      case 'admin-dash':
        return <AdminDashboard />;
      case 'vendor-dash':
        return <VendorDashboard store={allStores[0]} products={PRODUCTS.filter(p => p.storeId === 's1')} onNavigate={setCurrentView} />;
      case 'vendor-profile':
        return <VendorProfile store={allStores[0]} withdrawals={withdrawals} onSaveProfile={(u) => { setAllStores(prev => prev.map(s => s.id === 's1' ? {...s, ...u} : s)); alert("Updated!"); }} onRequestWithdrawal={(a) => alert(`Requested payout: $${a}`)} />;
      case 'product-detail':
        return selectedProduct ? (
          <div className="bg-white rounded-[40px] p-12 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-16 border border-gray-100 animate-in fade-in zoom-in duration-500">
             <div className="space-y-6">
                <div className="rounded-[32px] overflow-hidden bg-[#f9fafb] aspect-square flex items-center justify-center p-12 group">
                   <img src={selectedProduct.images[0]} className="max-h-full w-full object-contain group-hover:scale-105 transition-transform duration-700" alt={selectedProduct.name} />
                </div>
             </div>
             <div className="flex flex-col">
                <div className="flex justify-between items-start mb-6">
                   <nav className="flex text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 gap-2">
                      <span>SHOP</span>
                      <span className="text-gray-200">/</span>
                      <span>{selectedProduct.categoryId === 'c1' ? 'ELECTRONICS' : 'FASHION'}</span>
                   </nav>
                   <button 
                    onClick={() => handleToggleWishlist(selectedProduct)}
                    className={`p-3 rounded-2xl transition-all ${wishlist.some(p => p.id === selectedProduct.id) ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-300 hover:text-red-500'}`}
                   >
                     <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                   </button>
                </div>
                <h1 className="text-5xl font-black text-gray-900 mb-6 leading-[1.1] tracking-tight">{selectedProduct.name}</h1>
                <p className="text-gray-500 leading-relaxed mb-12 text-lg font-medium">{selectedProduct.description}</p>
                
                <div className="bg-[#fcfcfd] p-10 rounded-[32px] mb-10 border border-gray-50">
                   <div className="flex items-center justify-between mb-8">
                      <div>
                         <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Price</span>
                         <span className="text-5xl font-black text-gray-900 tracking-tighter">${selectedProduct.price.toFixed(2)}</span>
                      </div>
                      <div className="text-right">
                         <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Inventory</span>
                         <span className="text-emerald-500 font-black text-xl">In Stock</span>
                      </div>
                   </div>
                   <button 
                    onClick={() => handleAddToCart(selectedProduct)}
                    className="w-full bg-indigo-600 text-white py-6 rounded-2xl font-black text-xl hover:bg-indigo-700 transition-all shadow-[0_20px_50px_rgba(79,70,229,0.3)] hover:scale-[1.02] active:scale-[0.98]"
                   >
                     Add to Shopping Bag
                   </button>
                </div>
                <div className="mt-auto pt-10 border-t border-gray-50 flex items-center justify-between">
                   <div 
                    className="flex items-center gap-4 cursor-pointer hover:bg-gray-50 p-2 rounded-2xl transition-colors"
                    onClick={() => handleStoreSelect(selectedProduct.storeId)}
                   >
                      <img src={allStores.find(s => s.id === selectedProduct.storeId)?.logo} className="w-12 h-12 rounded-2xl object-cover shadow-sm" alt="" />
                      <div>
                         <p className="text-xs font-black text-gray-900 uppercase tracking-tight">Sold by {allStores.find(s => s.id === selectedProduct.storeId)?.name}</p>
                         <p className="text-[10px] font-bold text-indigo-600">View Storefront →</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        ) : null;
      default:
        return <div>View not found</div>;
    }
  };

  return (
    <Layout 
      user={currentUser} 
      onNavigate={setCurrentView} 
      currentView={currentView}
      cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
      onCountryChange={handleCountryChange}
    >
      <div className="fixed bottom-6 left-6 flex gap-2 z-50 bg-white/90 backdrop-blur-xl p-2.5 rounded-[24px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
         <button onClick={() => switchRole(UserRole.CUSTOMER)} className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${currentUser?.role === UserRole.CUSTOMER ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'}`}>CUSTOMER</button>
         <button onClick={() => switchRole(UserRole.VENDOR)} className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${currentUser?.role === UserRole.VENDOR ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'}`}>VENDOR</button>
         <button onClick={() => switchRole(UserRole.ADMIN)} className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${currentUser?.role === UserRole.ADMIN ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'}`}>ADMIN</button>
      </div>

      {renderView()}
    </Layout>
  );
};

export default App;
