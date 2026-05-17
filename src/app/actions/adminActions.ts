'use server'

import {supabase} from '@/lib/supabase';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {getServerSession} from 'next-auth';
import {authOptions} from "@/app/api/auth/[...nextauth]/route";

/**
 * 
 * @param formData 
 
 */
 

export async function createCategory(formData : FormData){

    const session = await getServerSession(authOptions);
  if (!session || !session.user?.isAdmin) {
    throw new Error('Unauthorized action. Admin access required.');
  }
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

    const session = await getServerSession(authOptions);
  if (!session || !session.user?.isAdmin) {
    throw new Error('Unauthorized action. Admin access required.');
  }

    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    const price = Number(formData.get('price'));
    const category_id = Number(formData.get('category_id'));
   // const image_url = formData.get('image_url') as string;

   const imageFile = formData.get('image') as File;

   let finalImageUrl = "";

   if(imageFile  && imageFile.size > 0){
    const fileName = `${Date.now()}-${imageFile.name.replace(/\s+/g,'-')}`;

    const  {data : uploadData, error:uploadError} = await supabase.storage.from('product-images')
    .upload(fileName,imageFile,{
        cacheControl: '3600',
        upsert:false,
    });

    if(uploadError){
        console.log('Error uploading image:',uploadError);
        throw new Error('Failed to upload image');
    }

    const {data:urlData}  = supabase.storage
    .from('product-images')
    .getPublicUrl(fileName);

    finalImageUrl = urlData.publicUrl;
   }

    const {error} = await supabase.from('products').insert([{
        name,
        description,
        price,
        category_id,
        image_url : finalImageUrl
    }]);

    if(error){
        console.log('Error creating product : ',error);
        throw new Error('Failed to create product');
    }

    revalidatePath('/admin');
    revalidatePath('/');
}

export async function deleteProduct(productId : number, imageUrl: string| null){
    const session = await getServerSession(authOptions);
  if (!session || !session.user?.isAdmin) {
    throw new Error('Unauthorized action. Admin access required.');
  }

    if(imageUrl){
        const fileName = imageUrl.split('/').pop();

        if(fileName){
            const { error : storageError} = await supabase.storage.from('product-images')
            .remove([fileName]);

            if(storageError){
                console.log("failed to delete image from storage: ", storageError);
            }
        }
    }

    const { error:dbError} = await supabase
    .from('products')
    .delete()
    .eq('id',productId);

    if(dbError){
        console.error('Error deleting product :',dbError);
        throw new Error('Failed to delete product');
    }

    revalidatePath('/admin');
    revalidatePath('/');
}

export async function updateProduct(formData : FormData){
    const session = await getServerSession(authOptions);
  if (!session || !session.user?.isAdmin) {
    throw new Error('Unauthorized action. Admin access required.');
  }
    const id = Number(formData.get('productId'));
    const oldImageUrl = formData.get('oldImageUrl') as string;

    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    const price = Number(formData.get('price'));
    const category_id = Number(formData.get('category_id'));

    const imageFile = formData.get('image') as File;

    let finalImageUrl = oldImageUrl;

    if(imageFile && imageFile.size > 0){
        if(oldImageUrl){
            const oldFileName = oldImageUrl.split('/').pop();
            if(oldFileName){
                await supabase.storage.from('product-images').remove([oldFileName]);
            }
        }

        const fileName = `${Date.now()}-${imageFile.name.replace(/\s+/g,'-')}`;
        const { error : uploadError} = await supabase.storage.from('product-images')
        .upload(fileName,imageFile);

        if(uploadError){
            throw new Error('Failed to upload new image');
        }

        const {data : urlData} = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName);

        finalImageUrl = urlData.publicUrl;

    }

    const {error} = await supabase
    .from('products')
    .update({
        name,
        description,
        price,
        category_id,
        image_url : finalImageUrl
    })
    .eq('id',id);

    if(error){
        console.log('Error updating product: ',error);
        throw new Error('Failed to update product');
    }

    revalidatePath('/admin');
    revalidatePath('/');
    redirect('/admin');


}