
import React from 'react';
import { MasterOrder, OrderStatus } from '../types';

interface OrderHistoryViewProps {
  orders: MasterOrder[];
}

const OrderHistoryView: React.FC<OrderHistoryViewProps> = ({ orders }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
         <h1 className="text-3xl font-black text-gray-900">My Orders</h1>
         <div className="flex gap-2">
            <span className="bg-indigo-100 text-indigo-700 text-xs font-black uppercase px-3 py-1 rounded-full">{orders.length} Orders Found</span>
         </div>
      </div>

      <div className="space-y-6">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="bg-gray-50 px-8 py-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100">
               <div className="flex items-center gap-8">
                  <div>
                     <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Order Placed</p>
                     <p className="text-sm font-bold text-gray-900">{order.createdAt}</p>
                  </div>
                  <div>
                     <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Total Amount</p>
                     <p className="text-sm font-bold text-gray-900">${order.totalAmount.toFixed(2)}</p>
                  </div>
                  <div>
                     <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Ship To</p>
                     <p className="text-sm font-bold text-indigo-600 cursor-help underline decoration-dotted">123 Market St...</p>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${order.status === OrderStatus.DELIVERED ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    {order.status}
                  </span>
                  <button className="bg-white border border-gray-200 px-4 py-1.5 rounded-xl text-xs font-bold hover:bg-gray-50 transition-all shadow-sm">View Details</button>
               </div>
            </div>
            
            <div className="p-8">
               <div className="space-y-8">
                  {order.subOrders.map(sub => (
                    <div key={sub.id} className="flex flex-col md:flex-row gap-8">
                       <div className="w-full md:w-1/3 space-y-2">
                          <p className="text-[10px] font-black uppercase text-gray-400">Vendor: TechHub Solutions</p>
                          <div className="flex items-center gap-2">
                             <div className={`w-2 h-2 rounded-full ${sub.status === OrderStatus.DELIVERED ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></div>
                             <span className="text-sm font-bold text-gray-900">{sub.status}</span>
                          </div>
                          <p className="text-xs text-gray-500">Estimated delivery: Tomorrow, before 6 PM</p>
                          <div className="h-1.5 w-full bg-gray-100 rounded-full mt-4">
                             <div className="h-full bg-indigo-600 rounded-full w-2/3 shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>
                          </div>
                       </div>
                       <div className="flex-1 space-y-4">
                          {sub.items.map(item => (
                            <div key={item.id} className="flex items-center gap-4 group">
                               <div className="w-16 h-16 bg-gray-50 rounded-2xl border border-gray-100 flex-shrink-0" />
                               <div className="flex-1">
                                  <h5 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{item.productName}</h5>
                                  <p className="text-xs text-gray-400 font-medium">Quantity: {item.quantity}</p>
                               </div>
                               <p className="font-black text-gray-900">${item.price.toFixed(2)}</p>
                            </div>
                          ))}
                       </div>
                       <div className="w-full md:w-auto flex items-end gap-2">
                          <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100">Write Review</button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        ))}
        {orders.length === 0 && (
          <div className="bg-white rounded-3xl p-20 text-center border border-gray-100 shadow-sm">
             <div className="text-6xl mb-6">🛍️</div>
             <h3 className="text-2xl font-black text-gray-900">No orders yet</h3>
             <p className="text-gray-500 mb-8">Ready to start your first shopping adventure?</p>
             <button className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-indigo-100">Start Shopping</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryView;
