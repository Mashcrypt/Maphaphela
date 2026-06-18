export interface Subscriber {
  id: string;
  fullName?: string;
  email?: string;
  phone?: string;
  subscribeByEmail: boolean;
  subscribeByWhatsApp: boolean;
  createdAt: string;
}

export interface KotaProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  active: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export type OrderStatus = "pending" | "confirmed" | "ready" | "collected" | "cancelled";

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email?: string;
  items: OrderItem[];
  subtotal: number;
  total: number;
  collectionDate: string;
  collectionTime: string;
  notes?: string;
  status: OrderStatus;
  createdAt: string;
}
