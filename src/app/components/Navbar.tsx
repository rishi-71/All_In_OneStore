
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
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Area - Updated to Orange! */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-orange-100 rounded-xl group-hover:bg-orange-200 transition-colors">
              <ShoppingBag className="text-orange-600 h-6 w-6" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-gray-900">
              All_In_One<span className="text-orange-500">Store</span>
            </span>
          </Link>

          {/* Buttons Area */}
          <div className="flex items-center gap-4 sm:gap-6">
            <AuthButton session={session} />
            
            {session?.user?.email === myAdminEmail && (
              <Link 
                href="/admin" 
                className="hidden sm:flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-slate-800 transition shadow-sm hover:shadow-md"
              >
                <ShieldAlert className="h-4 w-4 text-orange-400" />
                <span className="font-medium">Admin Dashboard</span>
              </Link>
            )}

            <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>
            
            <CartIcon />
          </div>
        </div>
      </div>
    </nav>
  );
}