import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Category, Product } from "../../../types";
import { ArrowLeft, PackageX } from "lucide-react";
import ProductCard from "@/app/components/ProductCard";

export default async function CategoryPage({params}:{params: Promise<{slug: string}>}){

  const {slug} = await params;
  const {data : category, error:categoryError} = await supabase
  .from('categories')
  .select('*')
  .eq('slug',slug)
  .single<Category>();

  if(categoryError || !category){
    return(
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Category Not Found</h1>
        <p className="text-gray-500 mb-6">We couldn't find the category you're looking for.</p>
        <Link href="/" className="text-blue-600 hover:underline flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    );
  }
  const { data: products, error : productsError}  = await supabase
  .from('products')
  .select('*')
  .eq('category_id',category.id)
  .returns<Product[]>();

  return(
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Header Section */}
        <div className="mb-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-orange-500 transition-colors mb-6 group">
            {/* The arrow will slide left slightly when you hover over the link! */}
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> 
            Back to store
          </Link>
          
          <div className="flex items-end gap-4">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 capitalize tracking-tight">
              {category.name}
            </h1>
            <span className="text-slate-500 font-medium text-lg mb-1 pb-0.5">
              ({products?.length || 0} items)
            </span>
          </div>
        </div>

        {/* Products Grid Section */}
        {!products || products.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-16 flex flex-col items-center text-center shadow-sm max-w-2xl mx-auto mt-10">
            <div className="p-5 bg-orange-50 rounded-full mb-6">
              <PackageX className="h-10 w-10 text-orange-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">No products found</h2>
            <p className="text-slate-500 mb-8 max-w-sm">
              We are currently restocking our {category.name} collection. Check back soon for exciting new products!
            </p>
            <Link href="/" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-500 transition-colors">
              Browse other categories
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} /> 
            ))}
          </div>
        )}
        
      </div>
    </div>         
  );
}

