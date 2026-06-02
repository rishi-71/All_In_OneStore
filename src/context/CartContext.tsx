"use client";

import { CartItem, Product } from "@/types";
import { useContext, useEffect, useState } from "react";
import { createContext } from "react";

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    clearCart: ()=> void;
    increaseQuantity: (productId: number) => void;
    decreaseQuantity: (productId: numebr) => void;
    cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReachNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(()=>{
        setIsMounted(true);
        const savedCart = localStorage.getItem('product_cart');
        if(savedCart){
            setCart(JSON.parse(savedCart));
        }
    },[]);

    useEffect(()=>{
        if(isMounted){
            localStorage.setItem('product_cart',JSON.stringify(cart));
        }
    },[cart, isMounted]);

    const addToCart = (product : Product) =>{
        setCart((prevCart) =>{
            const existingItem = prevCart.find((item) => item.id === product.id);

            if(existingItem){
                return prevCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity+1}: item);
            }
            return [...prevCart, {...product,quantity:1}];
        });
    };

    const removeFromCart = (productId: number) =>{
        setCart((prevCart) => prevCart.filter((item) => item.id !== productId));

    };
    
    const clearCart = () => setCart([]);

    const increaseQuantity = (productId: number) =>{
        setCart((prevCart) => prevCart.map((item) => item.id === productId ? { ... item, quantity: item.quantity +1 }: item));
    };

    const decreaseQuantity = (productId: number) =>{
        setCart((prevCart) => prevCart.map((item) => item.id === productId && item.quantity > 1 ? {...item, quantity: item.quantity -1 }: item
    )
);
    }

    const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity,0);

    return (
        <CartContext.Provider value={{cart, addToCart, removeFromCart, clearCart, increaseQuantity, decreaseQuantity, cartTotal}}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart(){
    const context = useContext(CartContext);
    if(context === undefined){
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}