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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Header Section */}
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to all categories
        </Link>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 capitalize">
          {category.name}
        </h1>
      </div>

      {/* Products Grid Section */}
      {/* Check if the products array is empty. If yes, show a "No products" message */}
      {!products || products.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-12 flex flex-col items-center text-center shadow-sm">
          <div className="p-4 bg-gray-50 rounded-full mb-4">
            <PackageX className="h-8 w-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">No products found</h2>
          <p className="text-gray-500 max-w-sm">
            We haven't added any items to this category yet. Check back soon!
          </p>
        </div>
      ) : (
        /* If products exist, map through them and display them in a responsive grid */
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
  {products.map((product) => (
    <ProductCard key={product.id} product={product} /> 
  ))}
</div>
      )}


    </div>         
  );
}

