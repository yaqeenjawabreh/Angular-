export interface Product {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  category: string;
  brand?: string;
  rating?: number;
  stock?: number;
  discountPercentage?: number;

  // Technical specifications
  weight: number;
  dimensions: { width: number; height: number; depth: number };
  warrantyInformation: string;
  shippingInformation: string;
}
