
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Store, Product } from '../types';

interface VendorDashboardProps {
  store: Store;
  products: Product[];
  onNavigate: (view: string) => void;
}

const data = [
  { name: '01 Oct', sales: 1200 },
  { name: '05 Oct', sales: 2400 },
  { name: '10 Oct', sales: 1800 },
  { name: '15 Oct', sales: 3600 },
  { name: '20 Oct', sales: 3100 },
  { name: '25 Oct', sales: 4200 },
  { name: '30 Oct', sales: 3800 },
];

const VendorDashboard: React.FC<VendorDashboardProps> = ({ store, products, onNavigate }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Store Header */}
      <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
        <img src={store.logo} alt={store.name} className="w-24 h-24 rounded-2xl object-cover border-4 border-gray-50" />
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">{store.name}</h1>
          <p className="text-gray-500 text-sm mb-4 max-w-xl">{store.description}</p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <span className="flex items-center gap-1 text-yellow-500 bg-yellow-50 px-3 py-1 rounded-full text-sm font-bold">
               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
               {store.rating} Rating
            </span>
            <span className="text-sm font-medium text-gray-500 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
               Commission: {store.commissionRate * 100}%
            </span>
            <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
               Active Status
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2 w-full md:w-auto">
          <button 
            onClick={() => onNavigate('vendor-profile')}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95"
          >
            Edit Store Profile
          </button>
          <button 
            onClick={() => onNavigate('vendor-profile')}
            className="bg-white border border-gray-200 px-6 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition-all active:scale-95 text-gray-700"
          >
            Withdraw Earnings
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100">
           <h3 className="text-indigo-100 text-sm font-medium mb-1">Total Sales</h3>
           <p className="text-4xl font-black mb-6">${store.totalSales.toLocaleString()}</p>
           <div className="flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-3 py-1 rounded-full">
             <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 10l7-7 7 7"/></svg>
             +24.8% from last month
           </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
           <h3 className="text-gray-400 text-sm font-medium mb-1">Net Earnings (After Comm.)</h3>
           <p className="text-4xl font-black text-gray-900 mb-6">${(store.totalSales * (1 - store.commissionRate)).toLocaleString()}</p>
           <p className="text-xs text-gray-400">Platform keeps {(store.commissionRate * 100).toFixed(0)}% per sale.</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
           <h3 className="text-gray-400 text-sm font-medium mb-1">Total Orders</h3>
           <p className="text-4xl font-black text-gray-900 mb-6">312</p>
           <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                 {[1,2,3].map(i => <img key={i} src={`https://picsum.photos/seed/${i+10}/50/50`} className="w-8 h-8 rounded-full border-2 border-white" alt="Orderer" />)}
                 <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-400">+8</div>
              </div>
              <span className="text-xs font-semibold text-gray-500">Recently fulfilled</span>
           </div>
        </div>
      </div>

      {/* Sales Analytics */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-gray-900">Sales Analytics</h3>
          <select className="bg-gray-50 border-none text-sm font-semibold rounded-lg px-4 py-2 outline-none cursor-pointer">
            <option>Last 30 Days</option>
            <option>Last 3 Months</option>
            <option>Last Year</option>
          </select>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
              <Tooltip 
                contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}}
              />
              <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Product Management Preview */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex items-center justify-between">
           <div>
              <h3 className="text-xl font-bold text-gray-900">Your Products</h3>
              <p className="text-gray-500 text-sm">Manage inventory and pricing.</p>
           </div>
           <button 
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2 active:scale-95"
            onClick={() => onNavigate('vendor-products')}
           >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
              Add Product
           </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-8 py-4">Product</th>
                <th className="px-8 py-4">Price</th>
                <th className="px-8 py-4">Stock</th>
                <th className="px-8 py-4">Category</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <img src={p.images[0]} className="w-12 h-12 rounded-lg object-cover" alt="" />
                      <div>
                        <p className="font-bold text-gray-900">{p.name}</p>
                        <p className="text-xs text-gray-400">ID: {p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 font-bold text-gray-900">${p.price.toFixed(2)}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${p.stock < 10 ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
                      <span className="text-sm font-semibold">{p.stock} units</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-gray-500 text-sm">Electronics</td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase rounded-full">Live</span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex gap-3">
                      <button className="text-indigo-600 hover:text-indigo-900 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
                      <button className="text-red-600 hover:text-red-900 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 11-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
