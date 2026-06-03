'use client';

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";

export default function CartIcon(){
    const {cart} = useCart();
    const [mounted, setMounted] = useState(false);

    useEffect(()=> setMounted(true), []);

    const itemCount = cart.reduce((total, item) => total + item.quantity,0);

    return (
    <Link href="/checkout" className="relative p-2 text-gray-600 hover:text-blue-600 transition">
      <ShoppingCart className="h-6 w-6" />
      {mounted && itemCount > 0 && (
        <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
          {itemCount}
        </span>
      )}
    </Link>
  );
}