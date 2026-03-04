import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRightIcon,
  CheckCircleIcon,
  TruckIcon,
  WalletIcon } from
'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../types';
import { toast } from 'sonner';
interface FormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  note: string;
}
export function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'momo'>('cod');
  const [formData, setFormData] = useState<FormData>({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    address: currentUser?.address || '',
    note: ''
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
  {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Vui lòng nhập họ tên';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Vui lòng nhập số điện thoại';
    } else if (!/^[0-9]{10,11}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Số điện thoại không hợp lệ';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng nhập email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Vui lòng nhập địa chỉ giao hàng';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const { ordersApi } = await import('../api/client');
      const res = await ordersApi.create({
        items: items.map((it) => ({ productId: Number(it.product.id), quantity: it.quantity })),
        shippingInfo: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          note: formData.note || undefined,
        },
        paymentMethod,
      });
      const order = res && typeof res === 'object' ? res : {};
      setOrderId((order as any)?.orderCode || (order as any)?.id || `ORD-${Date.now().toString().slice(-6)}`);
      setIsSuccess(true);
      clearCart();
      toast.success(paymentMethod === 'momo' ? 'Thanh toán MoMo thành công!' : 'Đặt hàng thành công!');
    } catch (err: any) {
      toast.error(err.message || 'Đặt hàng thất bại. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };
  if (items.length === 0 && !isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Giỏ hàng trống
          </h1>
          <Link to="/products" className="text-blue-600 hover:text-blue-700">
            ← Tiếp tục mua sắm
          </Link>
        </div>
      </div>);

  }
  if (isSuccess) {
    const isMomo = paymentMethod === 'momo';
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full mx-4 text-center">

          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${isMomo ? 'bg-pink-100' : 'bg-green-100'}`}>

            <CheckCircleIcon
              className={`w-10 h-10 ${isMomo ? 'text-pink-600' : 'text-green-600'}`} />

          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {isMomo ? 'Thanh toán MoMo thành công!' : 'Đặt hàng thành công!'}
          </h1>
          <p className="text-gray-600 mb-4">
            Mã đơn hàng của bạn:{' '}
            <span className="font-semibold">{orderId}</span>
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Chúng tôi sẽ liên hệ xác nhận đơn hàng trong thời gian sớm nhất.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/orders"
              className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">

              Xem đơn hàng
            </Link>
            <Link
              to="/"
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">

              Về trang chủ
            </Link>
          </div>
        </motion.div>
      </div>);

  }
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link to="/" className="hover:text-blue-600">
            Trang chủ
          </Link>
          <ChevronRightIcon className="w-4 h-4" />
          <Link to="/cart" className="hover:text-blue-600">
            Giỏ hàng
          </Link>
          <ChevronRightIcon className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Thanh toán</span>
        </nav>

        <h1 className="text-2xl font-bold text-gray-900 mb-8">Thanh toán</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Shipping Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Thông tin giao hàng
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="Nguyễn Văn A" />

                    {errors.name &&
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    }
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="0901234567" />

                    {errors.phone &&
                    <p className="text-red-500 text-sm mt-1">
                        {errors.phone}
                      </p>
                    }
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="email@example.com" />

                    {errors.email &&
                    <p className="text-red-500 text-sm mt-1">
                        {errors.email}
                      </p>
                    }
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Địa chỉ giao hàng *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố" />

                    {errors.address &&
                    <p className="text-red-500 text-sm mt-1">
                        {errors.address}
                      </p>
                    }
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Ghi chú
                    </label>
                    <textarea
                      name="note"
                      value={formData.note}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Ghi chú về đơn hàng (tùy chọn)" />

                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Phương thức thanh toán
                </h2>

                <div className="space-y-4">
                  {/* COD Option */}
                  <label
                    className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}>

                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 w-4 h-4 text-blue-600" />

                    <TruckIcon
                      className={`w-6 h-6 ${paymentMethod === 'cod' ? 'text-blue-600' : 'text-gray-400'}`} />

                    <div>
                      <p
                        className={`font-medium ${paymentMethod === 'cod' ? 'text-blue-900' : 'text-gray-900'}`}>

                        Thanh toán khi nhận hàng (COD)
                      </p>
                      <p className="text-sm text-gray-500">
                        Thanh toán bằng tiền mặt khi nhận hàng
                      </p>
                    </div>
                  </label>

                  {/* MoMo Option */}
                  <label
                    className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'momo' ? 'border-pink-600 bg-pink-50' : 'border-gray-200 hover:border-pink-300'}`}>

                    <input
                      type="radio"
                      name="payment"
                      value="momo"
                      checked={paymentMethod === 'momo'}
                      onChange={() => setPaymentMethod('momo')}
                      className="mt-1 w-4 h-4 text-pink-600" />

                    <WalletIcon
                      className={`w-6 h-6 ${paymentMethod === 'momo' ? 'text-pink-600' : 'text-gray-400'}`} />

                    <div className="flex-1">
                      <p
                        className={`font-medium ${paymentMethod === 'momo' ? 'text-pink-900' : 'text-gray-900'}`}>

                        Ví MoMo
                      </p>
                      <p className="text-sm text-gray-500">
                        Thanh toán qua ví điện tử MoMo
                      </p>

                      <AnimatePresence>
                        {paymentMethod === 'momo' &&
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                            marginTop: 0
                          }}
                          animate={{
                            height: 'auto',
                            opacity: 1,
                            marginTop: 16
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            marginTop: 0
                          }}
                          className="overflow-hidden">

                            <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg border border-pink-100 shadow-sm">
                              <div className="w-48 h-48 border-2 border-pink-600 rounded-xl flex items-center justify-center bg-[linear-gradient(to_right,#fdf2f8_1px,transparent_1px),linear-gradient(to_bottom,#fdf2f8_1px,transparent_1px)] bg-[size:10px_10px] mb-4 relative">
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <span className="text-pink-600 font-bold text-lg bg-white px-3 py-1 rounded shadow-sm">
                                    QR Code MoMo
                                  </span>
                                </div>
                              </div>
                              <p className="text-center text-sm text-gray-600 font-medium">
                                Quét mã QR bằng ứng dụng MoMo để thanh toán
                              </p>
                              <p className="text-center text-xs text-gray-500 mt-2">
                                Hotline hỗ trợ: 1900 54 54 41
                              </p>
                            </div>
                          </motion.div>
                        }
                      </AnimatePresence>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Đơn hàng của bạn
                </h2>

                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item) =>
                  <div key={item.product.id} className="flex gap-3">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover" />

                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 line-clamp-2">
                          {item.product.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          x{item.quantity}
                        </p>
                        <p className="text-sm font-semibold text-red-600">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Tạm tính</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Phí vận chuyển</span>
                    <span className="text-green-600">Miễn phí</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between">
                    <span className="font-semibold text-gray-900">
                      Tổng cộng
                    </span>
                    <span className="text-xl font-bold text-red-600">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full mt-6 py-3 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 ${paymentMethod === 'momo' ? 'bg-pink-600 hover:bg-pink-700 disabled:bg-pink-400' : 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400'}`}>

                  {isSubmitting ?
                  <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {paymentMethod === 'momo' ?
                    'Đang kết nối MoMo...' :
                    'Đang xử lý...'}
                    </> :
                  paymentMethod === 'momo' ?
                  'Thanh toán với MoMo' :

                  'Đặt hàng'
                  }
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>);

}