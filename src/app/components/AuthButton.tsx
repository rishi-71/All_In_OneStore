"use client";

import { signIn, signOut} from "next-auth/react";
import { LogOut, UserCircle } from "lucide-react";

export default function AuthButton({session}:{session: any}){
    if(session){
      return (
      <button 
        onClick={() => signOut()} 
        className="flex items-center gap-2 text-gray-600 hover:text-red-600 font-medium transition"
      >
        <LogOut className="h-5 w-5" />
        Log Out
      </button>
    );  
    }
    return (
    <button 
      onClick={() => signIn('google')} 
      className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition"
    >
      <UserCircle className="h-5 w-5" />
      Admin Login
    </button>
  );
}