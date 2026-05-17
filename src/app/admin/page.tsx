// app/admin/page.tsx
import { LayoutList, Package, Trash2, Edit } from 'lucide-react';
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      {/* --- TOP ROW: THE FORMS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* CREATE CATEGORY FORM */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <LayoutList className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Add Category</h2>
          </div>
          <form action={createCategory} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
              <input type="text" name="name" required className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">URL Slug</label>
              <input type="text" name="slug" required className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <button type="submit" className="bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">
              Save Category
            </button>
          </form>
        </div>

        {/* CREATE PRODUCT FORM */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <Package className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Add Product</h2>
          </div>
          <form action={createProduct} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
              <input type="text" name="name" required className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea name="description" required className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 outline-none" rows={2}></textarea>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                <input type="number" step="0.01" name="price" required className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select name="category_id" required className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 outline-none bg-white">
                  <option value="">Select...</option>
                  {categories?.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option> 
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
              <input type="file" name="image" accept="image/*" className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 outline-none bg-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100" />
            </div>
            <button type="submit" className="bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition">
              Save Product
            </button>
          </form>
        </div>
      </div>

      {/* --- BOTTOM ROW: MANAGE INVENTORY --- */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Manage Inventory</h2>
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Product Name</th>
                <th className="p-4 font-semibold">Price</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products?.map((product) => {
                
                // We use .bind() to pass the product ID and Image URL to our server action safely
                const deleteActionWithId = deleteProduct.bind(null, product.id, product.image_url || null);

                return (
                  <tr key={product.id} className="hover:bg-gray-50 transition">
                    <td className="p-4 font-medium text-gray-900 flex items-center gap-3">
                      {product.image_url && (
                        <img src={product.image_url} alt="thumbnail" className="w-10 h-10 rounded-md object-cover border border-gray-200" />
                      )}
                      {product.name}
                    </td>
                    <td className="p-4 text-gray-600">₹{product.price.toFixed(2)}</td>
                    <td className="p-4 flex items-center justify-end gap-3">
                      
                      {/* EDIT BUTTON (We will build this page next) */}
                      <Link 
                        href={`/admin/edit/${product.id}`}
                        className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                        title="Edit Product"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>

                      {/* DELETE BUTTON (Triggers our server action) */}
                      <form action={deleteActionWithId}>
                        <button 
                          type="submit" 
                          className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition"
                          title="Delete Product"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </form>

                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          
          {/* If there are no products, show a message */}
          {(!products || products.length === 0) && (
            <div className="text-center p-8 text-gray-500">
              No products found in the database.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}