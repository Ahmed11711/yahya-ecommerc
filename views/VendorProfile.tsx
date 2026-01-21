
import React, { useState } from 'react';
import { Store, WithdrawalRequest } from '../types';

interface VendorProfileProps {
  store: Store;
  withdrawals: WithdrawalRequest[];
  onSaveProfile: (updates: Partial<Store>) => void;
  onRequestWithdrawal: (amount: number) => void;
}

const VendorProfile: React.FC<VendorProfileProps> = ({ store, withdrawals, onSaveProfile, onRequestWithdrawal }) => {
  const [name, setName] = useState(store.name);
  const [description, setDescription] = useState(store.description);
  const [withdrawalAmount, setWithdrawalAmount] = useState<string>('');

  const netEarnings = store.totalSales * (1 - store.commissionRate);
  const totalWithdrawn = withdrawals
    .filter(w => w.status === 'COMPLETED')
    .reduce((sum, w) => sum + w.amount, 0);
  const availableBalance = netEarnings - totalWithdrawn;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Store Profile & Settings</h1>
          <p className="text-gray-500">Manage your vendor presence and financial details.</p>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => onSaveProfile({ name, description })}
             className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md"
           >
             Save Changes
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Store Settings */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              Store Information
            </h2>
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                 <div className="relative group">
                    <img src={store.logo} alt="Store Logo" className="w-32 h-32 rounded-2xl object-cover border-4 border-gray-50 shadow-inner" />
                    <button className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity font-bold text-xs">
                      Change Logo
                    </button>
                 </div>
                 <div className="flex-1 space-y-4 w-full">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Store Name</label>
                      <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-gray-50 border-gray-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-gray-700"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Store Description</label>
                      <textarea 
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full bg-gray-50 border-gray-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-gray-700 resize-none"
                      />
                    </div>
                 </div>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                Withdrawal History
              </h2>
            </div>
            <div className="overflow-x-auto -mx-8">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                  <tr>
                    <th className="px-8 py-4">Request ID</th>
                    <th className="px-8 py-4">Date</th>
                    <th className="px-8 py-4">Amount</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Method</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {withdrawals.map((w) => (
                    <tr key={w.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-4 font-mono text-xs font-bold text-gray-400">#{w.id}</td>
                      <td className="px-8 py-4 text-gray-600 font-medium">{w.requestedAt}</td>
                      <td className="px-8 py-4 font-bold text-gray-900">${w.amount.toFixed(2)}</td>
                      <td className="px-8 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider 
                          ${w.status === 'PENDING' ? 'bg-amber-100 text-amber-600' : 
                            w.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-600' : 
                            w.status === 'REJECTED' ? 'bg-red-100 text-red-600' : 
                            'bg-blue-100 text-blue-600'}`}
                        >
                          {w.status}
                        </span>
                      </td>
                      <td className="px-8 py-4 text-gray-500 font-medium">{w.method.replace('_', ' ')}</td>
                    </tr>
                  ))}
                  {withdrawals.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-8 py-12 text-center text-gray-400 font-medium">No withdrawal requests found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right: Earnings & Withdrawal Form */}
        <div className="space-y-6">
          <section className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100">
             <h3 className="text-indigo-100 text-xs font-bold uppercase tracking-widest mb-2">Available Balance</h3>
             <p className="text-5xl font-black mb-6">${availableBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
             <div className="space-y-3 pt-6 border-t border-indigo-500/50">
                <div className="flex justify-between text-sm">
                   <span className="text-indigo-200">Net Sales</span>
                   <span className="font-bold">${netEarnings.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-indigo-200">Total Withdrawn</span>
                   <span className="font-bold">-${totalWithdrawn.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
             </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Request Payout</h3>
            <div className="space-y-4">
               <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Amount to Withdraw</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                    <input 
                      type="number" 
                      placeholder="0.00"
                      value={withdrawalAmount}
                      onChange={(e) => setWithdrawalAmount(e.target.value)}
                      max={availableBalance}
                      className="w-full bg-gray-50 border-gray-100 rounded-xl pl-8 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-bold text-gray-700"
                    />
                  </div>
               </div>
               <div className="p-4 bg-gray-50 rounded-2xl flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
                  </div>
                  <div className="text-xs">
                     <p className="font-bold text-gray-900">Direct Bank Deposit</p>
                     <p className="text-gray-400 font-medium">Ends in **** 4291</p>
                  </div>
               </div>
               <button 
                 disabled={!withdrawalAmount || parseFloat(withdrawalAmount) <= 0 || parseFloat(withdrawalAmount) > availableBalance}
                 onClick={() => {
                   onRequestWithdrawal(parseFloat(withdrawalAmount));
                   setWithdrawalAmount('');
                 }}
                 className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
               >
                 Confirm Withdrawal
               </button>
               <p className="text-[10px] text-gray-400 text-center font-medium">Payouts usually arrive in 2-3 business days.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default VendorProfile;
