// app/admin/edit/[id]/page.tsx
import { supabase } from '@/lib/supabase';
import { Category, Product } from '@/types';
import { updateProduct } from '@/app/actions/adminActions';
import Link from 'next/link';
import { ArrowLeft, Edit3, Image as ImageIcon } from 'lucide-react';

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  // Await the params just like we learned earlier!
  const { id } = await params;

  // 1. Fetch the specific product we want to edit
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single<Product>();

  // 2. Fetch categories for the dropdown menu
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .returns<Category[]>();

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-10 font-bold text-red-500 bg-white rounded-3xl shadow-sm border border-red-100">
          Product not found.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 pt-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-orange-500 transition-colors mb-8 group">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> 
          Back to Dashboard
        </Link>

        {/* Main Edit Card */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-100 shadow-sm">
          
          {/* Header */}
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
            <div className="p-3 bg-orange-50 text-orange-500 rounded-2xl">
              <Edit3 className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Edit Product</h1>
              <p className="text-sm font-medium text-slate-500 mt-1 truncate max-w-sm sm:max-w-md">
                Updating: <span className="text-slate-900">{product.name}</span>
              </p>
            </div>
          </div>

          <form action={updateProduct} className="flex flex-col gap-6">
            <input type="hidden" name="productId" value={product.id} />
            <input type="hidden" name="oldImageUrl" value={product.image_url || ''} />

            {/* Product Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Product Name</label>
              <input type="text" name="name" defaultValue={product.name} required className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-gray-50/50 focus:bg-white" />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
              <textarea name="description" defaultValue={product.description} required className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-gray-50/50 focus:bg-white" rows={4}></textarea>
            </div>

            {/* Price and Category Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Price (₹)</label>
                <input type="number" step="0.01" name="price" defaultValue={product.price} required className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-gray-50/50 focus:bg-white" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                <select name="category_id" defaultValue={product.category_id} required className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-gray-50/50 focus:bg-white appearance-none">
                  {categories?.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option> 
                  ))}
                </select>
              </div>
            </div>

            {/* Image Section */}
            <div className="mt-4 border-2 border-dashed border-gray-200 rounded-2xl p-6 bg-gray-50/30">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-4">
                <ImageIcon className="h-4 w-4 text-slate-400" />
                Product Image
              </label>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                {/* Current Image Preview */}
                {product.image_url ? (
                  <div className="relative shrink-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Current</p>
                    <div className="w-24 h-24 bg-white rounded-xl border border-gray-100 flex items-center justify-center p-2 shadow-sm overflow-hidden">
                      <img src={product.image_url} alt="Current" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                  </div>
                ) : (
                  <div className="relative shrink-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Current</p>
                    <div className="w-24 h-24 bg-gray-100 rounded-xl border border-gray-200 flex items-center justify-center p-2 shadow-sm">
                      <span className="text-xs font-medium text-gray-400">No Img</span>
                    </div>
                  </div>
                )}

                {/* Upload New Image */}
                <div className="flex-grow w-full">
                  <p className="text-xs font-medium text-slate-500 mb-2">Upload a new image to replace the current one (optional):</p>
                  <input type="file" name="image" accept="image/*" className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-slate-900 file:text-white hover:file:bg-orange-500 transition-all cursor-pointer bg-white border border-gray-200 rounded-xl p-1" />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button type="submit" className="mt-6 w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-500 transition-colors shadow-lg hover:shadow-orange-500/25">
              Save Changes
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}