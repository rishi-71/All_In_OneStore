'use server'

import {supabase} from '@/lib/supabase';

import { revalidatePath } from 'next/cache';

/**
 * 
 * @param formData 
 
 */
 

export async function createCategory(formData : FormData){
    const name = formData.get('name') as string;
    const slug = formData.get('slug') as string;

    const { error } = await supabase.from('categories').insert([{name : name,slug : slug}]);

    if(error){
        console.error('Error creating category :' ,error);
        throw new Error('Failed to create category');
    }

    revalidatePath('/admin');
}

export async function createProduct(formData : FormData){

    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    const price = Number(formData.get('price'));
    const category_id = Number(formData.get('category_id'));
    const image_url = formData.get('image_url') as string;

    const {error} = await supabase.from('products').insert([{
        name,
        description,
        price,
        category_id,
        image_url
    }]);

    if(error){
        console.log('Error creating product : ',error);
        throw new Error('Failed to create product');
    }

    revalidatePath('/admin');
}