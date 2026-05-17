import {LayoutList , Package} from 'lucide-react';
import {supabase} from '@/lib/supabase';
import { Category } from '../../../types';
import { createCategory, createProduct } from '../actions/adminActions';

export default async function AdminDashboard(){
    const {data : categories} = await supabase.from('categories').select('*').returns<Category[]>();

return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* --- CREATE CATEGORY FORM --- */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <LayoutList className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Add Category</h2>
          </div>
          
          {/* We link the form to our server action using the 'action' prop */}
          <form action={createCategory} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
              {/* The 'name' attribute here is exactly what we look for in formData.get('name') */}
              <input 
                type="text" 
                name="name" 
                required 
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g., Laptops"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">URL Slug</label>
              <input 
                type="text" 
                name="slug" 
                required 
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g., laptops"
              />
            </div>
            <button type="submit" className="bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">
              Save Category
            </button>
          </form>
        </div>

        {/* --- CREATE PRODUCT FORM --- */}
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
              <textarea name="description" required className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 outline-none" rows={3}></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                <input type="number" step="0.01" name="price" required className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                {/* We map through the categories we fetched at the top of the file to populate the dropdown options */}
                <select name="category_id" required className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 outline-none bg-white">
                  <option value="">Select...</option>
                  {categories?.map(category => (
                    // The value is the ID because that's what our foreign key expects
                    <option key={category.id} value={category.id}>{category.name}</option> 
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
  <input 
    type="file" 
    name="image" 
    accept="image/*" /* This ensures the user can only select image files */
    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 outline-none bg-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100" 
  />
            </div>

            <button type="submit" className="bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition">
              Save Product
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}