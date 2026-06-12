"use client";
import { useCart } from "@/context/CartContext";
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, ShieldCheck, LogIn } from "lucide-react";
import Link from "next/link";
import { createRazorpayOrder } from "../actions/paymentActions";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
//import { createRazorpayOrder } from "../actions/paymentActions";
import { saveOrder } from "../actions/orderActions";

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

    const { data: session, status} = useSession();

    

    const router = useRouter();

    const handlePayment = async () =>{
      if(cartTotal <= 0) return;
      setIsProcessing(true);

      if(!session) {
        signIn('google');
        return
      }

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

          handler: async function (response: any) {
          try {
            // 1. Wait for the order to be securely saved to Supabase
            await saveOrder(response.razorpay_payment_id, cart, cartTotal);
            
            // 2. Clear their local shopping cart
            clearCart(); 
            
            // 3. Send them to the success page!
            window.location.href = `/success?payment_id=${response.razorpay_payment_id}`;
            
          } catch (error) {
            console.error("Failed to save order to database:", error);
            alert("Payment successful, but we had trouble saving your receipt. Please contact support.");
          }
        },
          prefill: {
            name: session.user?.email || '',
            email: session.user?.email || '',
         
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
          <div className="lg:col-span-8">
            {/* ... Keep the entire Left Column (Cart Items List) exactly the same ... */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <ul className="divide-y divide-gray-100">
                {cart.map((item) => (
                  <li key={item.id} className="p-6 flex flex-col sm:grid sm:grid-cols-12 gap-6 items-center hover:bg-gray-50/30 transition-colors">
                    <div className="col-span-6 flex items-center gap-6 w-full">
                      <div className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center p-2 border border-gray-100">
                        {item.image_url ? <img src={item.image_url} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" /> : <span className="text-xs text-gray-400">No Img</span>}
                      </div>
                      <div className="flex flex-col">
                        <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">{item.name}</h3>
                        <span className="text-sm text-slate-500">₹{item.price.toLocaleString('en-IN')} each</span>
                      </div>
                    </div>
                    <div className="col-span-3 flex justify-center w-full">
                      <div className="flex items-center border border-gray-200 rounded-xl bg-white shadow-sm">
                        <button onClick={() => decreaseQuantity(item.id)} disabled={item.quantity <= 1} className="p-2 text-slate-600 disabled:opacity-30"><Minus className="h-4 w-4" /></button>
                        <span className="w-10 text-center font-bold text-slate-900 text-sm">{item.quantity}</span>
                        <button onClick={() => increaseQuantity(item.id)} className="p-2 text-slate-600"><Plus className="h-4 w-4" /></button>
                      </div>
                    </div>
                    <div className="col-span-3 flex items-center justify-end w-full gap-4">
                      <span className="text-lg font-extrabold text-slate-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500"><Trash2 className="h-5 w-5" /></button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="p-6 border-t border-gray-100 bg-gray-50/50"><button onClick={clearCart} className="text-sm font-semibold text-slate-500 hover:text-red-500">Clear Cart</button></div>
            </div>
          </div>

          {/* RIGHT COLUMN: Order Summary Sidecard */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-100">
                <div className="flex justify-between text-slate-600"><span>Subtotal</span><span className="font-semibold text-slate-900">₹{cartTotal.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between text-slate-600"><span>Shipping</span><span className="text-green-600 font-bold text-xs bg-green-50 px-2 py-0.5 rounded-full">Free</span></div>
              </div>

              <div className="flex justify-between items-end mb-8">
                <span className="text-slate-900 font-bold text-lg">Total</span>
                <span className="text-3xl font-extrabold text-orange-600">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>

              {/* DYNAMIC BUTTON CHANGES: Shows login prompt styling if they have no session */}
              <button 
                onClick={handlePayment} 
                disabled={isProcessing || status === 'loading'}
                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg ${
                  !session 
                    ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange-500/20' 
                    : 'bg-slate-900 text-white hover:bg-orange-500 shadow-slate-900/10 hover:shadow-orange-500/20'
                }`}
              >
                {status === 'loading' ? (
                  'Verifying...'
                ) : !session ? (
                  <>
                    <LogIn className="h-5 w-5" />
                    <span>Login to Checkout</span>
                  </>
                ) : isProcessing ? (
                  'Processing...'
                ) : (
                  <>
                    <span>Proceed to Pay</span>
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>
              
              <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-400 mt-4">
                <ShieldCheck className="h-4 w-4" />
                <span>Secure account integration active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
