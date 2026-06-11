"use server"

import Razorpay from "razorpay";

export async function createRazorpayOrder(amountInRupees: number) {
    try {
        const razorpay = new Razorpay({
            key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
            key_secret: process.env.RAZORPAY_KEY_SECRET!,
        });

        const options = {
            amount: Math.round(amountInRupees * 100),
            currency: 'INR',
            receipt: 'receipt_' + Math.random().toString(36).substring(2,15),
        };

        const order = await razorpay.orders.create(options);

        return order;
    } catch (error) {
        console.error("Error creating Razorpay order:",error);
        throw new Error('Failed to create payment order');
    }
}