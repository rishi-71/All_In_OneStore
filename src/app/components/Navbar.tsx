// components/Navbar.tsx
import Link from 'next/link';
import { ShoppingBag, ShieldAlert } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Area */}
          <Link href="/" className="flex items-center gap-2">
            <ShoppingBag className="text-blue-600 h-7 w-7" />
            <span className="font-bold text-2xl tracking-tight text-gray-900">
              All_In_One<span className="text-blue-600">Store</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            {/* We will wire this up to NextAuth later */}
            <button className="text-gray-600 hover:text-gray-900 font-medium transition">
              Log In
            </button>
            
            <Link 
              href="/admin" 
              className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition shadow-sm"
            >
              <ShieldAlert className="h-4 w-4" />
              <span className="font-medium">Admin Panel</span>
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}