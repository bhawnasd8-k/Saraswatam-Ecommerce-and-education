export interface Product {
  id: number;
  title: string;
  category: string;
  price: string;
  oldPrice?: string;
  author?: string;
  rating?: number;
  image: string;
  badge?: string[];
}
