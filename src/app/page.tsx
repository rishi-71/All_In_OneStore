import Link from "next/link";
import {supabase} from '@/lib/supabase';
import { Category } from "../types";
import {  PackageX, Smartphone, Laptop, Armchair, Shirt, Dumbbell, Sparkles} from 'lucide-react';

const getCategoryIcon = (slug: string) => {
  const normalized = slug.toLowerCase();
  if (normalized.includes('phone') || normalized.includes('mobile')) return <Smartphone className="h-8 w-8" />;
  if (normalized.includes('laptop') || normalized.includes('computer')) return <Laptop className="h-8 w-8" />;
  if (normalized.includes('chair') || normalized.includes('furniture')) return <Armchair className="h-8 w-8" />;
  if (normalized.includes('cloth') || normalized.includes('apparel')) return <Shirt className="h-8 w-8" />;
  if (normalized.includes('sport') || normalized.includes('gym')) return <Dumbbell className="h-8 w-8" />;
  return <Sparkles className="h-8 w-8" />; // Default icon
};

export default async function Home(){
  const { data : categories, error} = await supabase
  .from('categories')
  .select('*')
  .order('created_at',{ ascending : true})
  .returns<Category[]>();

  if(error){
    console.error("Error fetching categories:",error);
    return(
      <div className="text-center mt-20 text-red-600 font-bold">
        Oops! We couldn't load the store categories right now.
      </div>
    );
  }
  return (
   <div className="relative min-h-screen bg-gray-50 overflow-hidden">
      
      {/* DECORATIVE BACKGROUND BLOBS */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10">
        
        {/* HERO SECTION */}
        <div className="text-center mb-24 mt-10">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold tracking-wide mb-4">
            Welcome to the ultimate store
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Discover Everything <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
              You Need Today.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-medium">
            Browse through our live categories fetched directly from our high-speed database. Quality products, just a click away.
          </p>
        </div>

        {/* CATEGORY GRID SECTION */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Explore Categories</h2>
        </div>
        
        {!categories || categories.length === 0 ? (
          <div className="p-16 text-center bg-white border border-gray-100 rounded-3xl shadow-sm">
            <PackageX className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-700">No categories found</h3>
            <p className="text-slate-500 mt-2">Head to the Admin panel to create some!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link href={`/category/${category.slug}`} key={category.id} className="group">
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1 hover:border-orange-200 transition-all duration-300 h-full flex flex-col items-start relative overflow-hidden">
                  
                  {/* Decorative corner accent on hover */}
                  <div className="absolute -right-12 -top-12 w-24 h-24 bg-gradient-to-br from-orange-100 to-orange-50 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out z-0"></div>

                  {/* Icon Box */}
                  <div className="relative z-10 p-4 bg-gray-50 rounded-2xl group-hover:bg-orange-500 group-hover:text-white text-slate-600 transition-colors duration-300 mb-6">
                    {getCategoryIcon(category.slug)}
                  </div>
                  
                  {/* Text Content */}
                  <div className="relative z-10 mt-auto">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm font-semibold text-orange-500 flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                      Explore collection 
                      <span className="group-hover:translate-x-1 transition-transform inline-block">&rarr;</span>
                    </p>
                  </div>

                </div>
              </Link>
            ))}
          </div>
        )}
        
      </div>
    </div>
  );
}