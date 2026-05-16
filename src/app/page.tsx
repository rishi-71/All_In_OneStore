import Link from "next/link";
import {supabase} from '@/lib/supabase';
import { Category } from "../../types";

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Discover Everything You Need
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Browse through our live categories fetched directly from the database.
        </p>
      </div>

      {/* Category Grid */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse Categories</h2>
      
      {/* Check if we have categories, if not, show a fallback message */}
      {!categories || categories.length === 0 ? (
        <div className="p-10 text-center bg-gray-100 rounded-xl text-gray-500">
          No categories found. Head to the Admin panel to create some!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* 3. Loop through our REAL data instead of mock data */}
          {categories.map((category) => (
            <Link href={`/category/${category.slug}`} key={category.id}>
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-500 hover:-translate-y-1 transition-all duration-200 group cursor-pointer">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm font-medium text-blue-500">
                  Explore products &rarr;
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
      
    </div>
  );
}