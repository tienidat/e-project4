import React, { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  PackageIcon,
  ShoppingCartIcon,
  DollarSignIcon,
  UsersIcon,
  TrendingUpIcon,
} from 'lucide-react';
import { adminApi } from '../../api/client';
import { mappers } from '../../api/mappers';
import { formatPrice } from '../../types';

export function DashboardPage() {
  const [stats, setStats] = useState<{
    totalProducts?: number;
    totalOrders?: number;
    totalUsers?: number;
    totalRevenue?: number;
  }>({});
  const [revenue, setRevenue] = useState<{ month: string; revenue: number }[]>([]);
  const [topProducts, setTopProducts] = useState<any[]>([]);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, revenueRes, topRes, ordersRes] = await Promise.all([
          adminApi.dashboard.stats(),
          adminApi.dashboard.revenue(6),
          adminApi.dashboard.topProducts(5),
          adminApi.dashboard.recentOrders(5),
        ]);
        setStats((statsRes as any) || {});
        setRevenue((Array.isArray(revenueRes) ? revenueRes : []).map((r: any) => ({
          month: r.month || '',
          revenue: Number(r.revenue) || 0,
        })));
        setTopProducts((Array.isArray(topRes) ? topRes : []).map(mappers.toProduct));
        setRecentOrders((Array.isArray(ordersRes) ? ordersRes : []).map(mappers.toOrder));
      } catch {
        setStats({});
        setRevenue([]);
        setTopProducts([]);
        setRecentOrders([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const totalRevenue = Number(stats.totalRevenue) || 0;
  const statCards = [
    {
      label: 'Tổng sản phẩm',
      value: stats.totalProducts ?? 0,
      icon: PackageIcon,
      color: 'bg-blue-500',
    },
    {
      label: 'Tổng đơn hàng',
      value: stats.totalOrders ?? 0,
      icon: ShoppingCartIcon,
      color: 'bg-orange-500',
    },
    {
      label: 'Doanh thu',
      value: formatPrice(totalRevenue),
      icon: DollarSignIcon,
      color: 'bg-green-500',
    },
    {
      label: 'Người dùng',
      value: stats.totalUsers ?? 0,
      icon: UsersIcon,
      color: 'bg-purple-500',
    },
  ];

  const statusLabels: Record<string, string> = {
    completed: 'Hoàn thành',
    pending: 'Chờ xác nhận',
    cancelled: 'Đã hủy',
    shipping: 'Đang giao',
    confirmed: 'Đã xác nhận',
  };

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color} text-white`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <TrendingUpIcon className="w-5 h-5 text-blue-600" />
            Doanh thu theo tháng
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `${value / 1000000}M`} />
                <Tooltip
                  formatter={(value: number) => formatPrice(value)}
                  labelStyle={{ color: '#374151' }}
                />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Sản phẩm bán chạy</h2>
          <div className="space-y-4">
            {topProducts.map((product) => (
              <div key={product.id} className="flex items-center gap-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 rounded-lg object-cover bg-gray-100"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{product.name}</p>
                  <p className="text-sm text-gray-500">{formatPrice(product.price)}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{product.sold}</p>
                  <p className="text-xs text-gray-500">đã bán</p>
                </div>
              </div>
            ))}
            {topProducts.length === 0 && (
              <p className="text-gray-500 text-sm">Chưa có dữ liệu</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">Đơn hàng gần đây</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mã đơn</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Khách hàng</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tổng tiền</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{order.orderCode || order.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.shippingInfo?.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{formatPrice(order.total)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        order.status === 'completed' ? 'bg-green-100 text-green-800' :
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {statusLabels[order.status] || order.status}
                    </span>
                  </td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">Chưa có đơn hàng</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
