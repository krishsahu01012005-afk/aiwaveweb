export type Category = 
  | 'Storage'
  | 'Design'
  | 'Productivity'
  | 'Development'
  | 'Communication';

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  rating: number; // 1-5
  price: number;
  popular?: boolean;
  domain: string; // Used to fetch official logos
}

export interface CartItem {
  product: Product;
  quantity: number;
}