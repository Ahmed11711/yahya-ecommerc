
export enum UserRole {
  ADMIN = 'ADMIN',
  VENDOR = 'VENDOR',
  CUSTOMER = 'CUSTOMER'
}

export interface Country {
  code: string;
  name: string;
  flag: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  vendorId?: string;
  selectedCountry?: string;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  zip: string;
  isDefault: boolean;
}

export interface Store {
  id: string;
  vendorId: string;
  name: string;
  logo: string;
  description: string;
  rating: number;
  totalSales: number;
  commissionRate: number;
  status: 'active' | 'suspended' | 'pending';
}

export interface Category {
  id: string;
  name: string;
  parentId?: string;
  icon?: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
  categoryId: string;
  rating: number;
  reviewsCount: number;
  createdAt: string;
  reviews?: Review[];
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  storeId: string;
}

export enum OrderStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  storeId: string;
}

export interface SubOrder {
  id: string;
  masterOrderId: string;
  storeId: string;
  items: OrderItem[];
  totalAmount: number;
  commissionAmount: number;
  vendorNetProfit: number;
  status: OrderStatus;
  createdAt: string;
}

export interface MasterOrder {
  id: string;
  customerId: string;
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: 'COD' | 'ONLINE';
  shippingAddress: string;
  createdAt: string;
  subOrders: SubOrder[];
}

export interface WithdrawalRequest {
  id: string;
  vendorId: string;
  amount: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
  requestedAt: string;
  method: 'BANK_TRANSFER' | 'PAYPAL';
}

export interface Transaction {
  id: string;
  vendorId: string;
  amount: number;
  type: 'EARNING' | 'WITHDRAWAL';
  status: 'PENDING' | 'COMPLETED' | 'REJECTED';
  date: string;
}
