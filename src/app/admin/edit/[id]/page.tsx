// app/admin/edit/[id]/page.tsx
import { supabase } from '@/lib/supabase';
import { Category, Product } from '@/types';
import { updateProduct } from '@/app/actions/adminActions';
import Link from 'next/link';
import { ArrowLeft, Edit3 } from 'lucide-react';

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
    return <div className="text-center p-10 font-bold text-red-500">Product not found.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      <Link href="/admin" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Dashboard
      </Link>

      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 mb-8 border-b pb-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
            <Edit3 className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Product: {product.name}</h1>
        </div>

        <form action={updateProduct} className="flex flex-col gap-5">
          {/* HIDDEN INPUTS: We need to pass the ID and old image URL to the server action */}
          <input type="hidden" name="productId" value={product.id} />
          <input type="hidden" name="oldImageUrl" value={product.image_url || ''} />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
            {/* Notice we use 'defaultValue' instead of 'value' to prepopulate the inputs */}
            <input type="text" name="name" defaultValue={product.name} required className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea name="description" defaultValue={product.description} required className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none" rows={4}></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
              <input type="number" step="0.01" name="price" defaultValue={product.price} required className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select name="category_id" defaultValue={product.category_id} required className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                {categories?.map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option> 
                ))}
              </select>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-2">
            <label className="block text-sm font-medium text-gray-700 mb-3">Product Image</label>
            {product.image_url && (
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Current Image:</p>
                <img src={product.image_url} alt="Current" className="w-32 h-32 object-cover rounded-md border border-gray-300 shadow-sm" />
              </div>
            )}
            <p className="text-xs text-gray-500 mb-2">Upload a new image to replace the current one (optional):</p>
            <input type="file" name="image" accept="image/*" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
          </div>

          <button type="submit" className="mt-4 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-sm">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}