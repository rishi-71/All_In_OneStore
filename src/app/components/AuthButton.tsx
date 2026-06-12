"use client";

import { signIn, signOut} from "next-auth/react";
import { LogOut, UserCircle } from "lucide-react";

export default function AuthButton({session}:{session: any}){
    if(session){
      const firstName = session.user?.name?.split(" ")[0] || "User";

      return (
<div className="flex items-center gap-4">
        <span className="text-sm font-semibold text-slate-700 hidden sm:inline">
          Hello, <span className="text-orange-500">{firstName}</span>
        </span>
        <button 
          onClick={() => signOut()} 
          className="flex items-center gap-2 text-slate-500 hover:text-red-500 font-medium transition text-sm bg-slate-50 hover:bg-red-50 px-3 py-1.5 rounded-lg"
        >
          <LogOut className="h-4 w-4" />
          <span>Log Out</span>
        </button>
      </div>
    );  
    }
    return (
    <button 
      onClick={() => signIn('google')} 
      className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition"
    >
      <UserCircle className="h-5 w-5" />
      Login
    </button>
  );
}