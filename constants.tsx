
import { UserRole, User, Store, Category, Product, WithdrawalRequest, Country } from './types';

export const COUNTRIES: Country[] = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
];

export const MOCK_USER: User = {
  id: 'u1',
  name: 'John Doe',
  email: 'john@example.com',
  role: UserRole.CUSTOMER,
  avatar: 'https://picsum.photos/seed/user1/200/200',
  selectedCountry: 'US'
};

export const CATEGORIES: Category[] = [
  { id: 'c1', name: 'Electronics', icon: '📱' },
  { id: 'c2', name: 'Fashion', icon: '👕' },
  { id: 'c3', name: 'Home & Kitchen', icon: '🍳' },
  { id: 'c4', name: 'Sports', icon: '⚽' },
  { id: 'c5', name: 'Beauty', icon: '💄' },
];

export const STORES: Store[] = [
  {
    id: 's1',
    vendorId: 'v1',
    name: 'TechHub Solutions',
    logo: 'https://picsum.photos/seed/store1/200/200',
    description: 'Leading provider of electronic gadgets and accessories.',
    rating: 4.8,
    totalSales: 12500,
    commissionRate: 0.1,
    status: 'active'
  },
  {
    id: 's2',
    vendorId: 'v2',
    name: 'Style Haven',
    logo: 'https://picsum.photos/seed/store2/200/200',
    description: 'Boutique fashion for the modern era.',
    rating: 4.5,
    totalSales: 8400,
    commissionRate: 0.15,
    status: 'active'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    storeId: 's1',
    name: 'Wireless Noise Cancelling Headphones',
    description: 'Premium sound quality with active noise cancellation.',
    price: 299.99,
    stock: 45,
    images: ['https://picsum.photos/seed/p1/600/400'],
    categoryId: 'c1',
    rating: 4.7,
    reviewsCount: 128,
    createdAt: '2023-10-01'
  },
  {
    id: 'p2',
    storeId: 's1',
    name: 'Smart Watch Series X',
    description: 'Stay connected with health tracking and notifications.',
    price: 399.00,
    stock: 20,
    images: ['https://picsum.photos/seed/p2/600/400'],
    categoryId: 'c1',
    rating: 4.9,
    reviewsCount: 85,
    createdAt: '2023-11-05'
  },
  {
    id: 'p3',
    storeId: 's2',
    name: 'Classic Leather Jacket',
    description: 'Handcrafted genuine leather jacket for all seasons.',
    price: 189.50,
    stock: 12,
    images: ['https://picsum.photos/seed/p3/600/400'],
    categoryId: 'c2',
    rating: 4.3,
    reviewsCount: 42,
    createdAt: '2023-09-15'
  },
  {
    id: 'p4',
    storeId: 's2',
    name: 'Vintage Denim Jeans',
    description: 'Comfortable fit denim jeans with a vintage wash.',
    price: 75.00,
    stock: 60,
    images: ['https://picsum.photos/seed/p4/600/400'],
    categoryId: 'c2',
    rating: 4.5,
    reviewsCount: 210,
    createdAt: '2023-12-01'
  }
];

export const MOCK_WITHDRAWALS: WithdrawalRequest[] = [
  { id: 'w1', vendorId: 'v1', amount: 500.00, status: 'COMPLETED', requestedAt: '2023-11-20', method: 'BANK_TRANSFER' },
  { id: 'w2', vendorId: 'v1', amount: 1200.00, status: 'PENDING', requestedAt: '2023-12-05', method: 'BANK_TRANSFER' },
  { id: 'w3', vendorId: 'v1', amount: 250.00, status: 'REJECTED', requestedAt: '2023-10-15', method: 'PAYPAL' },
];
