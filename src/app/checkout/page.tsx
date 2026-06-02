"use client";
import { useCart } from "@/context/CartContext";
import { Trash2, ShoppingBag, Plus, Minus } from "lucide-react";
import Link from "next/link";


export default function CheckoutPage() {
    const { cart, removeFromCart, cartTotal, clearCart, increaseQuantity, decreaseQuantity} = useCart();
    if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        <ul className="divide-y divide-gray-200">
          {cart.map((item) => (
            <li key={item.id} className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                {item.image_url ? (
                  <img src={item.image_url} alt={item.name} className="w-16 h-16 rounded-md object-cover border" />
                ) : (
                  <div className="w-16 h-16 bg-gray-100 rounded-md flex items-center justify-center text-xs text-gray-400">No Img</div>
                )}
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                  <div className="flex items-center inline-flex border border-gray-200 rounded-lg">
                    <button 
                      onClick={() => decreaseQuantity(item.id)}
                      disabled={item.quantity <= 1} // Disable button if quantity is 1
                      className="p-2 text-gray-600 hover:bg-gray-100 transition rounded-l-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    
                    <span className="px-4 py-1 font-semibold text-gray-900 border-x border-gray-200 min-w-[3rem] text-center">
                      {item.quantity}
                    </span>
                    
                    <button 
                      onClick={() => increaseQuantity(item.id)}
                      className="p-2 text-gray-600 hover:bg-gray-100 transition rounded-r-lg"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-gray-500">Qty: {item.quantity}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-lg font-extrabold text-gray-900">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
                <button 
                  onClick={() => removeFromCart(item.id)} 
                  className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
        
        <div className="bg-gray-50 p-6 border-t border-gray-200 flex items-center justify-between">
          <span className="text-lg font-medium text-gray-700">Total</span>
          <span className="text-2xl font-extrabold text-blue-600">₹{cartTotal.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button onClick={clearCart} className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition">
          Clear Cart
        </button>
        <button 
          onClick={() => alert("Payment Gateway Integration Goes Here! 🚀")} 
          className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-sm"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
