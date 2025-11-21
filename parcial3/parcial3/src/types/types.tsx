export interface Product {
  id: number | string;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export interface User {
  role: 'manager' | 'customer';
  name: string;
}

export interface CartItem extends Product {}
