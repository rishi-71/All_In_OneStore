// app/actions/orderActions.ts
'use server';

import { supabase } from '@/lib/supabase';
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { CartItem } from '@/types';

export async function saveOrder(paymentId: string, cartItems: CartItem[], totalAmount: number) {
  // 1. Check if the user is actually logged in
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    throw new Error("Unauthorized: Must be logged in to save an order.");
  }

  // 2. Look up this specific user's ID in our Supabase 'users' table
  const { data: user, error: userError } = await supabase
    .from('users')
    .select('id')
    .eq('email', session.user.email)
    .single();

  if (userError || !user) {
    throw new Error("User not found in the database.");
  }

  // 3. Create the Main Order record
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert([{
      user_id: user.id,
      razorpay_payment_id: paymentId,
      total_amount: totalAmount,
      status: 'Paid'
    }])
    .select('id') // We need to return the newly created Order ID!
    .single();

  if (orderError || !order) {
    console.error("Order Creation Error:", orderError);
    throw new Error("Failed to create the main order.");
  }

  // 4. Format the cart items to match our 'order_items' table structure
  const orderItemsData = cartItems.map((item) => ({
    order_id: order.id,        // The ID of the order we just created above
    product_id: item.id,       // The ID of the product
    quantity: item.quantity,
    price_at_time: item.price  // Save the price NOW, in case it changes next week
  }));

  // 5. Insert all items into the order_items table at once
  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItemsData);

  if (itemsError) {
    console.error("Order Items Creation Error:", itemsError);
    throw new Error("Failed to save the order items.");
  }

  // Return success!
  return order.id;
}