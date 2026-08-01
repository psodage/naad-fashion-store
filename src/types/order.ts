export type OrderStatus =
  | "placed"
  | "confirmed"
  | "packed"
  | "shipped"
  | "out-for-delivery"
  | "delivered"
  | "cancelled"
  | "returned";

export interface OrderStatusEntry {
  status: OrderStatus;
  label: string;
  timestamp: string | null;
  isCompleted: boolean;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
  mrp: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  statusTimeline: OrderStatusEntry[];
  shippingAddress: import("./user").Address;
  paymentMethod: string;
  createdAt: string;
  estimatedDelivery: string;
  trackingId?: string;
}
