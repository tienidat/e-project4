/**
 * Map API response sang format frontend types
 */

import type { Product, Category, Order, User, Review, CartItem } from '../types';

function toProduct(api: any): Product {
  const cat = api.categorySlug || api.category?.slug || 'phone';
  return {
    id: String(api.id),
    name: api.name,
    price: Number(api.price),
    originalPrice: api.originalPrice != null ? Number(api.originalPrice) : undefined,
    image: api.image || '',
    images: Array.isArray(api.images) ? api.images : (api.image ? [api.image] : []),
    category: cat === 'laptop' ? 'laptop' : 'phone',
    brand: api.brand || '',
    specs: api.specs || {},
    description: api.description || '',
    rating: Number(api.rating) || 0,
    reviewCount: Number(api.reviewCount) || 0,
    sold: Number(api.sold) || 0,
    inStock: Number(api.inStock) ?? 0,
    isNew: Boolean(api.isNew),
    isBestSeller: Boolean(api.isBestSeller),
    createdAt: api.createdAt ? new Date(api.createdAt).toISOString().split('T')[0] : '',
  };
}

function toCategory(api: any): Category {
  return {
    id: String(api.id),
    name: api.name,
    slug: api.slug,
    icon: api.icon || 'Smartphone',
    productCount: Number(api.productCount) ?? 0,
  };
}

function toOrder(api: any): Order {
  const items: CartItem[] = (api.items || []).map((it: any) => ({
    product: toProduct(it.product || {}),
    quantity: Number(it.quantity) || 0,
  }));
  const total = api.total != null ? Number(api.total) : Number(api.totalAmount) || 0;
  const shipping = api.shippingInfo || {};
  return {
    id: String(api.id),
    orderCode: api.orderCode || `ORD-${api.id}`,
    userId: String(api.userId),
    items,
    total,
    status: (api.status || 'pending').toLowerCase(),
    shippingInfo: {
      name: shipping.name || '',
      phone: shipping.phone || '',
      email: shipping.email || '',
      address: shipping.address || '',
      note: shipping.note,
    },
    paymentMethod: (api.paymentMethod || 'cod') as 'cod' | 'momo',
    createdAt: api.createdAt ? new Date(api.createdAt).toISOString() : new Date().toISOString(),
  };
}

function toUser(api: any): User {
  return {
    id: String(api.id),
    name: api.name,
    email: api.email,
    phone: api.phone || '',
    address: api.address || '',
    role: (api.role || 'user').toLowerCase() as 'user' | 'admin',
    isLocked: Boolean(api.isLocked),
    createdAt: api.createdAt ? new Date(api.createdAt).toISOString().split('T')[0] : '',
  };
}

function toReview(api: any): Review {
  return {
    id: String(api.id),
    userId: String(api.userId),
    userName: api.userName || '',
    productId: String(api.productId),
    rating: Number(api.rating) || 0,
    comment: api.comment || '',
    createdAt: api.createdAt ? new Date(api.createdAt).toISOString().split('T')[0] : '',
    isApproved: Boolean(api.isApproved),
  };
}

export const mappers = {
  toProduct,
  toCategory,
  toOrder,
  toUser,
  toReview,
};
