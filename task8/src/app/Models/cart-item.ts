export interface CartItem {
  id: number;
  title: string;
  thumbnail: string;
  price: number; // price after discount
  quantity: number;
}
