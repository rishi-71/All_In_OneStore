"use client";
import { useCart } from "@/context/CartContext";
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, ShieldCheck, Currency } from "lucide-react";
import Link from "next/link";
import { createRazorpayOrder } from "../actions/paymentActions";
import { useState } from "react";
import { useRouter } from "next/navigation";

const loadRazorpayScript = () =>{
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};


export default function CheckoutPage() {
    const { cart, removeFromCart, cartTotal, clearCart, increaseQuantity, decreaseQuantity} = useCart();
    const [isProcessing, setIsProcessing] = useState(false);

    const router = useRouter();

    const handlePayment = async () =>{
      if(cartTotal <= 0) return;
      setIsProcessing(true);

      try {
        const isLoaded = await loadRazorpayScript();
        if(!isLoaded){
          alert('Failed to load Razorpay SDK. Please check your internet connection');
          setIsProcessing(false);
          return;
        }

        const order = await createRazorpayOrder(cartTotal);

        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: order.amount,
          currency: order.currency,
          name:'All_In_One Store',
          description: 'Test Transaction',
          order_id: order.id,

          handler: function (response: any) {
            clearCart();
            router.push(`/success?payment_id=${response.razorpay_payment_id}`);
          },
          prefill: {
            name: 'Test Customer',
            email: 'test@example.com',
            contact: '9999999999'
          },
          theme: {
            color: '#f97316'
          }
        };

        const paymentObject = new (window as any).Razorpay(options);

        paymentObject.on('payment.failed', function(response: any){
          alert(`Payment failed: ${response.error.description}`);
        })

        paymentObject.open();

      } catch (error) {
        console.error(error);
        alert('Something went wrong during checkout.');
      }finally {
        setIsProcessing(false);
      }
    }
    if (cart.length === 0) {
    return (
     <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-gray-50">
        <div className="p-6 bg-orange-100 rounded-full mb-6">
          <ShoppingBag className="h-12 w-12 text-orange-500" />
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Your cart is empty</h1>
        <p className="text-slate-500 mb-8 max-w-md">
          Looks like you haven't added anything to your cart yet. Discover our top categories and find something you love.
        </p>
        <Link href="/" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-500 transition-colors shadow-lg hover:shadow-orange-500/25">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
   <div className="min-h-screen bg-gray-50 pb-24 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-10 tracking-tight">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT COLUMN: Cart Items (Takes up 8 of 12 columns on desktop) */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              
              {/* Table Header (Hidden on Mobile) */}
              <div className="hidden sm:grid grid-cols-12 gap-4 p-6 bg-gray-50/50 border-b border-gray-100 text-sm font-semibold text-slate-500 uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>

              <ul className="divide-y divide-gray-100">
                {cart.map((item) => (
                  <li key={item.id} className="p-6 flex flex-col sm:grid sm:grid-cols-12 gap-6 items-center hover:bg-gray-50/30 transition-colors">
                    
                    {/* 1. Product Info & Image */}
                    <div className="col-span-6 flex items-center gap-6 w-full">
                      <div className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 bg-gray-50 rounded-2xl flex items-center justify-center p-2 border border-gray-100">
                        {item.image_url ? (
                          <img src={item.image_url} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                        ) : (
                          <span className="text-xs text-gray-400 font-medium">No Img</span>
                        )}
                      </div>
                      <div className="flex flex-col">
                        <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">{item.name}</h3>
                        <span className="text-sm text-slate-500 mb-2">₹{item.price.toLocaleString('en-IN')} each</span>
                        
                        {/* Mobile trash button - shows under title on small screens */}
                        <button 
                          onClick={() => removeFromCart(item.id)} 
                          className="sm:hidden self-start flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-600 transition"
                        >
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      </div>
                    </div>

                    {/* 2. Interactive Quantity Controls */}
                    <div className="col-span-3 flex justify-center w-full mt-4 sm:mt-0">
                      <div className="flex items-center border border-gray-200 rounded-xl bg-white shadow-sm">
                        <button 
                          onClick={() => decreaseQuantity(item.id)}
                          disabled={item.quantity <= 1}
                          className="p-2 text-slate-600 hover:bg-gray-50 transition rounded-l-xl disabled:opacity-30"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-10 text-center font-bold text-slate-900 text-sm">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => increaseQuantity(item.id)}
                          className="p-2 text-slate-600 hover:bg-gray-50 transition rounded-r-xl"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* 3. Total Price & Desktop Trash Button */}
                    <div className="col-span-3 flex items-center justify-between sm:justify-end w-full gap-4 mt-2 sm:mt-0">
                      <span className="sm:hidden text-sm font-semibold text-slate-500 uppercase tracking-wider">Total:</span>
                      <span className="text-lg font-extrabold text-slate-900">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <button 
                        onClick={() => removeFromCart(item.id)} 
                        className="hidden sm:flex p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remove from cart"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>

                  </li>
                ))}
              </ul>
              
              {/* Clear Cart Footer */}
              <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-start">
                <button onClick={clearCart} className="text-sm font-semibold text-slate-500 hover:text-red-500 transition-colors">
                  Clear Cart
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Order Summary Sidecard (Takes up 4 of 12 columns) */}
          <div className="lg:col-span-4">
            {/* sticky top-24 makes this card scroll down with the user if they have lots of items! */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-100">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold text-xs uppercase tracking-wider border border-green-200 bg-green-50 px-2 py-0.5 rounded-full">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-8">
                <span className="text-slate-900 font-bold text-lg">Total</span>
                <span className="text-3xl font-extrabold text-orange-600">
                  ₹{cartTotal.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Dynamic glowing button */}
              <button 
                onClick={handlePayment} 
                disabled={isProcessing}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-orange-500 transition-colors duration-300 shadow-lg hover:shadow-orange-500/25 mb-4 group"
              >
               {isProcessing ? 'Processing...' : 'Checkout'}
               {!isProcessing && <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />} 
               
              </button>
              
              {/* Trust Badge */}
              <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
                <ShieldCheck className="h-4 w-4" />
                <span>Secure Checkout provided by MockMate</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
