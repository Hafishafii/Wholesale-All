export interface OrderDetailsType {
  id: string;
  title: string;
  color: string;
  quantity: number;
  price: number;
  discount: number;
  total: number;
  confirmedDate: string;
  deliveredDate: string;
  shop: string;
  contact: string;
  image: string;
  rating: number; // ✅ Add this
}
