interface Category {
  title: string;
  slug: string;
  description: string;
  active: boolean;
}

export interface Product {
   id: number;
  title: string;
  author: string;
  description: string;
  price: number;
  active: boolean;
  category: Category[];
}

export interface OrderItem {
  product_id: number;
  quantity: number;
}

export interface Order {
  id?: number;
  status: string;
  items: OrderItem[];
}

export interface Cart extends Product {
    quantity : number
}
