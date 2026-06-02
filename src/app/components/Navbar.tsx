
import Link from 'next/link';
import { ShoppingBag, ShieldAlert } from 'lucide-react';
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import AuthButton from './AuthButton';
import CartIcon from './CartIcons';

export default async function Navbar() {
  // Fetch the session on the server
  const session = await getServerSession(authOptions);

  const myAdminEmail = "rishikeshpatole99@gmail.com";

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

          {/* Buttons Area */}
          <div className="flex items-center gap-6">
            
            {/* 1. The Login/Logout Button */}
            <AuthButton session={session} />

            <CartIcon/>
            
            {/* 2. THE ADMIN BUTTON */}
            {/* This checks if you are logged in AND your email matches exactly */}
            {session?.user?.email === myAdminEmail && (
              <Link 
                href="/admin" 
                className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition shadow-sm"
              >
                <ShieldAlert className="h-4 w-4" />
                <span className="font-medium">Admin Dashboard</span>
              </Link>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}