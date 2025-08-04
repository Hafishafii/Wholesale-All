export interface Product {
  id: string;
  title: string;
  description: string;
  mainImage: string;
  thumbnails: string[];
  price: number;
  originalPrice: number;
  rating: number;
  fabric: string;
  sleeve: string;
  pattern: string;
  collar: string;
  color: string;
  packOf: number;
  subtitle: string;
colorVariants: string[];
  // New field (optional)
}
