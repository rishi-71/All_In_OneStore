import Link from "next/link";
import { CheckCircle, ShoppingBag, ArrowRight } from "lucide-react";

export default async function SuccessPage({ searchParams }: { searchParams: Promise< {payment_id?: string}> }) {
    const { payment_id} = await searchParams;

    return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden relative">
        
        {/* Decorative Orange Header Background */}
        <div className="h-32 bg-gradient-to-br from-orange-400 to-orange-500 w-full absolute top-0 left-0 z-0"></div>

        <div className="relative z-10 pt-20 pb-10 px-8 flex flex-col items-center text-center">
          
          {/* Checkmark Icon */}
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg mb-6 border-4 border-gray-50">
            <CheckCircle className="h-12 w-12 text-green-500" />
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Payment Successful!</h1>
          <p className="text-slate-500 mb-8 font-medium">
            Thank you for your order. We are processing it and will send you an email confirmation shortly.
          </p>

          {/* Receipt Details Box */}
          <div className="w-full bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100 text-left">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Transaction ID</p>
            <p className="text-slate-900 font-mono font-medium truncate">
              {payment_id || 'N/A'}
            </p>
          </div>

          {/* Call to Action Buttons */}
          <div className="w-full flex flex-col gap-3">
            <Link 
              href="/" 
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-orange-500 transition-colors duration-300 shadow-md"
            >
              <ShoppingBag className="h-5 w-5" />
              Continue Shopping
            </Link>
            
            <Link 
              href="/" 
              className="w-full bg-white text-slate-600 border border-gray-200 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors duration-300"
            >
              Back to Home <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}