export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

export interface Order {
  id: number;
  customerId: number;
  customerName: string;
  status: OrderStatus;
  orderDate: string;
  totalWeight: number;
}

export interface OrderRequest {
  customerId: number;
  totalWeight: number;
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus;
}
