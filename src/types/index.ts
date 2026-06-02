export interface Category{
    id : number;
    name : string;
    slug : string;
    created_at? : string;
}

export interface Product {
    id : number;
    name : string;
    description : string;
    price : number;
    category_id : number;
    image_url? : string;
    created_at? : string;
}

export interface CartItem extends Product {
    quantity: number;
}