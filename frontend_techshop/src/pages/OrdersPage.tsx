import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PackageIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ShoppingBagIcon,
  ClockIcon,
  CheckCircleIcon,
  TruckIcon,
  XCircleIcon,
} from 'lucide-react';
import { ordersApi } from '../api/client';
import { mappers } from '../api/mappers';
import { formatPrice, formatDate } from '../types';

const statusConfig = {
  pending: { label: 'Chờ xác nhận', color: 'bg-yellow-100 text-yellow-800', icon: ClockIcon },
  confirmed: { label: 'Đã xác nhận', color: 'bg-blue-100 text-blue-800', icon: CheckCircleIcon },
  shipping: { label: 'Đang giao', color: 'bg-purple-100 text-purple-800', icon: TruckIcon },
  completed: { label: 'Hoàn thành', color: 'bg-green-100 text-green-800', icon: CheckCircleIcon },
  cancelled: { label: 'Đã hủy', color: 'bg-red-100 text-red-800', icon: XCircleIcon },
};

const paymentLabel: Record<string, string> = {
  cod: 'Thanh toán khi nhận hàng (COD)',
  momo: 'Ví MoMo',
};

export function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await ordersApi.getMyOrders(0, 50);
        const content = (res as any)?.content ?? (Array.isArray(res) ? res : []);
        setOrders((content as any[]).map(mappers.toOrder));
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <PackageIcon className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Chưa có đơn hàng nào</h1>
          <p className="text-gray-600 mb-6">Bạn chưa mua sản phẩm nào tại TechShop</p>
          <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
            <ShoppingBagIcon className="w-5 h-5" />
            Mua sắm ngay
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Đơn hàng của tôi</h1>
        <div className="space-y-4">
          {orders.map((order) => {
            const StatusIcon = statusConfig[order.status as keyof typeof statusConfig]?.icon || ClockIcon;
            const cfg = statusConfig[order.status as keyof typeof statusConfig] || statusConfig.pending;
            const isExpanded = expandedOrder === order.id;
            return (
              <motion.div key={order.id} layout className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                <button
                  onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-full ${cfg.color.split(' ')[0]}`}>
                      <StatusIcon className={`w-5 h-5 ${cfg.color.split(' ')[1]}`} />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Đơn hàng #{order.orderCode || order.id}</p>
                      <p className="text-sm text-gray-500">{formatDate(order.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="font-bold text-gray-900">{formatPrice(order.total)}</p>
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${cfg.color}`}>{cfg.label}</span>
                    </div>
                    {isExpanded ? <ChevronUpIcon className="w-5 h-5 text-gray-400" /> : <ChevronDownIcon className="w-5 h-5 text-gray-400" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-gray-100 bg-gray-50/50"
                    >
                      <div className="p-6">
                        <div className="space-y-4 mb-6">
                          {order.items.map((item: any, index: number) => (
                            <div key={index} className="flex gap-4">
                              <img src={item.product?.image} alt={item.product?.name} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                              <div className="flex-1">
                                <p className="font-medium text-gray-900 line-clamp-1">{item.product?.name}</p>
                                <p className="text-sm text-gray-500">{formatPrice(item.product?.price)} x {item.quantity}</p>
                              </div>
                              <p className="font-medium text-gray-900">{formatPrice((item.product?.price || 0) * item.quantity)}</p>
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Thông tin giao hàng</h4>
                            <div className="text-sm text-gray-600 space-y-1">
                              <p><span className="font-medium">Người nhận:</span> {order.shippingInfo?.name}</p>
                              <p><span className="font-medium">SĐT:</span> {order.shippingInfo?.phone}</p>
                              <p><span className="font-medium">Địa chỉ:</span> {order.shippingInfo?.address}</p>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Thanh toán</h4>
                            <div className="text-sm text-gray-600 space-y-1">
                              <p><span className="font-medium">Phương thức:</span> {paymentLabel[order.paymentMethod] || order.paymentMethod}</p>
                              <p><span className="font-medium">Tổng tiền:</span> <span className="text-red-600 font-bold">{formatPrice(order.total)}</span></p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
