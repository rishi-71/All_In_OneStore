'use client';

import { Product } from "@/types";
import { useCart } from "../../context/CartContext";

export default function ProductCard({ product }: {product: Product}){
    const { addToCart } = useCart();

    return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition group flex flex-col">
      <div className="aspect-square bg-gray-100 flex items-center justify-center relative overflow-hidden">
        {product.image_url ? (
          <img 
            src={product.image_url} 
            alt={product.name}
            className="object-cover w-full h-full group-hover:scale-105 transition duration-300"
          />
        ) : (
          <span className="text-gray-400 font-medium">No Image</span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-extrabold text-blue-600">
            ₹{product.price.toFixed(2)}
          </span>
          {/* Wire up the button! */}
          <button 
            onClick={() => addToCart(product)}
            className="bg-gray-900 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}