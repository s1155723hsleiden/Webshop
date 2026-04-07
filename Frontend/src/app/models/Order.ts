export interface User {
  id: number;
  email: string;
  firstName: string | null;
  lastName: string | null;
  address: string | null;
  zipCode: string | null;
  city: string | null;
  country: string | null;
}

export interface Armband {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: number;
}

export interface OrderItemModel {
  amount: number;
  product: Armband;
}

export interface OrderModel {
  id: number;
  user: User;
  armbands: Armband[];
  items: OrderItemModel[];
  orderDate: string;
  totalPrice: number;
  status: string;
}
