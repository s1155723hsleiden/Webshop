export interface OrderItemModel {
  name: string;
  price: number;
  quantity: number;
}

export interface OrderModel {
  id: number;
  orderDate: string;
  totalPrice: number;
  items: OrderItemModel[];
}
