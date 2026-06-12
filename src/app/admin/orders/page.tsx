import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { ArrowLeft, ShoppingCart,Receipt } from "lucide-react";

export default async function AdminOrdersPage() {
    const { data: orders, error} = await supabase
    .from('orders')
    .select(`*,users(name,email),
        order_items(
        quantity,
        price_at_time,
        products(name,image_url)
        )`
    )
    .order('created_at', {ascending:false});

    if(error) {
        console.error("Error fetching orders: ",error);
    }
    return (
    <div className="min-h-screen bg-gray-50 pb-20 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Back Button */}
        <div className="mb-8">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-orange-500 transition-colors mb-6 group">
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> 
            Back to Dashboard
          </Link>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-200 text-slate-700 rounded-2xl">
              <ShoppingCart className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Order History</h1>
              <p className="text-slate-500 mt-1 font-medium">View and manage all customer transactions.</p>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100 text-slate-400 text-xs font-bold uppercase tracking-widest">
                  <th className="p-5">Order Details</th>
                  <th className="p-5">Customer</th>
                  <th className="p-5">Purchased Items</th>
                  <th className="p-5">Status</th>
                  <th className="p-5 text-right">Total Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders?.map((order) => {
                  const orderDate = new Date(order.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                  });

                  return (
                    <tr key={order.id} className="hover:bg-gray-50/50 transition-colors align-top">
                      
                      {/* Order ID & Date */}
                      <td className="p-5">
                        <div className="flex items-center gap-2 text-sm font-mono font-bold text-slate-900 mb-1">
                          <Receipt className="h-4 w-4 text-orange-500" />
                          #{order.id.toString().padStart(5, '0')}
                        </div>
                        <div className="text-xs text-slate-500 font-medium ml-6">
                          {orderDate}
                        </div>
                      </td>

                      {/* Customer Info */}
                      <td className="p-5">
                        <p className="font-bold text-slate-900">{order.users?.name || 'Guest User'}</p>
                        <p className="text-xs text-slate-500">{order.users?.email}</p>
                      </td>

                      {/* THE NEW ITEMS COLUMN */}
                      <td className="p-5">
                        <div className="flex flex-col gap-3">
                          {/* Loop through the items inside this specific order */}
                          {order.order_items?.map((item: any, idx: number) => (
                            <div key={idx} className="flex items-start gap-3">
                              {/* Mini Product Image */}
                              <div className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center p-1 shrink-0">
                                {item.products?.image_url ? (
                                  <img src={item.products.image_url} alt="product" className="w-full h-full object-contain mix-blend-multiply" />
                                ) : (
                                  <Package className="h-4 w-4 text-gray-300" />
                                )}
                              </div>
                              {/* Product Name & Quantity */}
                              <div>
                                <p className="text-sm font-bold text-slate-700 line-clamp-1 max-w-[200px]" title={item.products?.name}>
                                  {item.products?.name || 'Deleted Product'}
                                </p>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Qty: <span className="font-bold text-slate-900">{item.quantity}</span> × ₹{item.price_at_time.toLocaleString('en-IN')}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="p-5">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                          {order.status}
                        </span>
                      </td>

                      {/* Total Amount */}
                      <td className="p-5 text-right font-extrabold text-slate-900 text-lg">
                        ₹{order.total_amount.toLocaleString('en-IN')}
                      </td>

                    </tr>
                  )
                })}
              </tbody>
            </table>
            
            {/* Empty State */}
            {(!orders || orders.length === 0) && (
              <div className="text-center p-16 flex flex-col items-center">
                <Receipt className="h-12 w-12 text-gray-300 mb-4" />
                <p className="text-slate-500 font-medium text-lg">No orders found.</p>
                <p className="text-slate-400 text-sm mt-1">When customers buy products, they will appear here.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}