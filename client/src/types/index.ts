export interface User {
  _id?: string;
  name: string;
  email: string;
  cartItems?: Record<string, number>;
}

export interface Product {
  _id: string;
  name: string;
  description: string[];
  price: number;
  offerPrice: number;
  image: string[];
  category: string;
  inStock: boolean;
  weight?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Address {
  _id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  street: string;
  city: string;
  state: string;
  zipcode: number;
  country: string;
  phone: string;
}

export interface OrderItem {
  product: Product | null;
  quantity: number;
}

export interface Order {
  _id: string;
  userId: string;
  items: OrderItem[];
  amount: number;
  address: Address;
  status: string;
  paymentType: "COD" | "Online";
  isPaid: boolean;
  createdAt: string;
}

export interface CategoryItem {
  text: string;
  path: string;
  image: string;
  bgColor: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
