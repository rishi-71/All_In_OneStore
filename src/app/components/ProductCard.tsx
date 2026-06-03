'use client';

import { Product } from "@/types";
import { useCart } from "../../context/CartContext";
import { ShoppingCart } from "lucide-react";

export default function ProductCard({ product }: {product: Product}){
    const { addToCart } = useCart();

    return (
   <div className="group bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative">
      
      {/* Image Container */}
      {/* Using aspect-video on mobile, aspect-square on desktop, with a soft gray background */}
      <div className="aspect-video sm:aspect-square bg-gray-50/50 flex items-center justify-center relative overflow-hidden p-6">
        {product.image_url ? (
          <img 
            src={product.image_url} 
            alt={product.name}
            // 'object-contain' prevents the laptop edges from getting cut off
            className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out mix-blend-multiply"
          />
        ) : (
          <span className="text-gray-400 font-medium text-sm bg-gray-100 px-4 py-2 rounded-full">No Image</span>
        )}
      </div>

      {/* Details Container */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight group-hover:text-orange-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-slate-500 mb-6 line-clamp-2 flex-grow">
          {product.description}
        </p>
        
        {/* Price and Action Row */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">
              Price
            </span>
            <span className="text-xl font-extrabold text-slate-900">
              {/* toLocaleString adds the correct commas for Indian currency formatting */}
              ₹{product.price.toLocaleString('en-IN')} 
            </span>
          </div>
          
          <button 
            onClick={() => addToCart(product)}
            className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-orange-500 transition-colors duration-300 active:scale-95 shadow-sm hover:shadow-orange-500/25"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
      
    </div>
  );
}