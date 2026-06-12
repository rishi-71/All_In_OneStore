// app/admin/page.tsx
import { LayoutList, Package, Trash2, Edit, TrendingUp, FolderPlus,ShoppingCart } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Category, Product } from '@/types';
import { createCategory, createProduct, deleteProduct } from '../actions/adminActions';
import Link from 'next/link';

export default async function AdminDashboard() {
  // 1. Fetch categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .returns<Category[]>();

  // 2. Fetch all products (ordered by newest first)
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
    .returns<Product[]>();

  return (
    <div className="min-h-screen bg-gray-50 pb-20 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- HEADER --- */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-500 mt-2 font-medium">Manage your store inventory, categories, and settings.</p>
        </div>

        {/* --- STATS OVERVIEW --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-5">
            <div className="p-4 bg-orange-50 rounded-2xl">
              <Package className="h-8 w-8 text-orange-500" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Total Products</p>
              <p className="text-3xl font-extrabold text-slate-900">{products?.length || 0}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-5">
            <div className="p-4 bg-slate-50 rounded-2xl">
              <LayoutList className="h-8 w-8 text-slate-700" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Total Categories</p>
              <p className="text-3xl font-extrabold text-slate-900">{categories?.length || 0}</p>
            </div>
          </div>
        </div>

        <Link href="/admin/orders" className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-md flex items-center justify-between group hover:bg-orange-500 transition-colors duration-300">
            <div className="flex items-center gap-5">
              <div className="p-4 bg-white/10 rounded-2xl">
                <ShoppingCart className="h-8 w-8 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-1 group-hover:text-orange-100">View All</p>
                <p className="text-2xl font-extrabold text-white">Orders</p>
              </div>
            </div>
            <div className="text-white opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
              &rarr;
            </div>
          </Link>

        {/* --- FORMS SECTION (Restructured Layout) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* LEFT: CREATE CATEGORY FORM (Takes 4 of 12 columns) */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-slate-50 text-slate-700 rounded-xl">
                  <FolderPlus className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">New Category</h2>
              </div>
              <form action={createCategory} className="flex flex-col gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Category Name</label>
                  <input type="text" name="name" required className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-gray-50/50 focus:bg-white" placeholder="e.g., Smartwatches" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">URL Slug</label>
                  <input type="text" name="slug" required className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-gray-50/50 focus:bg-white" placeholder="e.g., smartwatches" />
                </div>
                <button type="submit" className="mt-4 w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold hover:bg-orange-500 transition-colors shadow-md hover:shadow-orange-500/25">
                  Save Category
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: CREATE PRODUCT FORM (Takes 8 of 12 columns) */}
          <div className="lg:col-span-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-orange-50 text-orange-500 rounded-xl">
                  <Package className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Add New Product</h2>
              </div>
              <form action={createProduct} className="flex flex-col gap-5">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Product Name</label>
                    <input type="text" name="name" required className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-gray-50/50 focus:bg-white" />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                    <textarea name="description" required className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-gray-50/50 focus:bg-white" rows={3}></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Price (₹)</label>
                    <input type="number" step="0.01" name="price" required className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-gray-50/50 focus:bg-white" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                    <select name="category_id" required className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-gray-50/50 focus:bg-white appearance-none">
                      <option value="">Select Category...</option>
                      {categories?.map(category => (
                        <option key={category.id} value={category.id}>{category.name}</option> 
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Product Image</label>
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-2 bg-gray-50/50 hover:bg-gray-50 transition-colors">
                    <input type="file" name="image" accept="image/*" className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-slate-900 file:text-white hover:file:bg-orange-500 transition-all cursor-pointer" />
                  </div>
                </div>

                <button type="submit" className="mt-4 w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold hover:bg-orange-500 transition-colors shadow-md hover:shadow-orange-500/25">
                  Publish Product
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* --- BOTTOM ROW: MANAGE INVENTORY --- */}
        <div className="flex items-center gap-3 mb-6 mt-16">
          <div className="p-2 bg-slate-200 text-slate-700 rounded-lg">
            <TrendingUp className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Manage Inventory</h2>
        </div>
        
        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100 text-slate-400 text-xs font-bold uppercase tracking-widest">
                  <th className="p-5">Product Details</th>
                  <th className="p-5">Price</th>
                  <th className="p-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products?.map((product) => {
                  const deleteActionWithId = deleteProduct.bind(null, product.id, product.image_url || null);

                  return (
                    <tr key={product.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="p-5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center p-1 border border-gray-100 overflow-hidden shrink-0">
                            {product.image_url ? (
                              <img src={product.image_url} alt="thumbnail" className="w-full h-full object-contain mix-blend-multiply" />
                            ) : (
                              <Package className="h-5 w-5 text-gray-300" />
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{product.name}</p>
                            <p className="text-xs text-slate-500 truncate max-w-[200px] sm:max-w-xs">{product.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-5 text-slate-700 font-semibold">
                        ₹{product.price.toLocaleString('en-IN')}
                      </td>
                      <td className="p-5">
                        <div className="flex items-center justify-end gap-3">
                          <Link 
                            href={`/admin/edit/${product.id}`}
                            className="p-2.5 text-slate-400 bg-slate-50 rounded-xl hover:bg-orange-500 hover:text-white transition-colors shadow-sm"
                            title="Edit Product"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>

                          <form action={deleteActionWithId}>
                            <button 
                              type="submit" 
                              className="p-2.5 text-slate-400 bg-slate-50 rounded-xl hover:bg-red-500 hover:text-white transition-colors shadow-sm"
                              title="Delete Product"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            
            {(!products || products.length === 0) && (
              <div className="text-center p-16 flex flex-col items-center">
                <Package className="h-12 w-12 text-gray-300 mb-4" />
                <p className="text-slate-500 font-medium">Your inventory is currently empty.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}