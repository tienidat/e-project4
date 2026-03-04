export interface ProductSpecs {
  cpu?: string;
  ram?: string;
  storage?: string;
  screen?: string;
  battery?: string;
  os?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: 'phone' | 'laptop';
  brand: string;
  specs: ProductSpecs;
  description: string;
  rating: number;
  reviewCount: number;
  sold: number;
  inStock: number;
  isNew: boolean;
  isBestSeller: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: 'user' | 'admin';
  isLocked: boolean;
  createdAt: string;
}

export interface ShippingInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
  note?: string;
}

export interface Order {
  id: string;
  orderCode?: string;  // Mã hiển thị (ORD-xxx), id dùng cho API
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled';
  shippingInfo: ShippingInfo;
  paymentMethod: 'cod' | 'momo';
  createdAt: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: string;
  isApproved: boolean;
}

export function formatPrice(price: number): string {
  return price.toLocaleString('vi-VN') + '₫';
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}