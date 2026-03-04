import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrashIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  ArrowLeftIcon } from
'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../types';
export function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBagIcon className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Giỏ hàng trống
          </h1>
          <p className="text-gray-600 mb-6">
            Bạn chưa có sản phẩm nào trong giỏ hàng
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">

            <ArrowLeftIcon className="w-5 h-5" />
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>);

  }
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          Giỏ hàng ({items.length} sản phẩm)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <AnimatePresence>
                {items.map((item) =>
                <motion.div
                  key={item.product.id}
                  initial={{
                    opacity: 0,
                    height: 0
                  }}
                  animate={{
                    opacity: 1,
                    height: 'auto'
                  }}
                  exit={{
                    opacity: 0,
                    height: 0
                  }}
                  className="flex gap-4 p-4 border-b border-gray-100 last:border-0">

                    {/* Image */}
                    <Link
                    to={`/product/${item.product.id}`}
                    className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-gray-100">

                      <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover" />

                    </Link>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <Link
                      to={`/product/${item.product.id}`}
                      className="font-medium text-gray-900 hover:text-blue-600 line-clamp-2">

                        {item.product.name}
                      </Link>
                      <p className="text-sm text-gray-500 mt-1">
                        {item.product.brand}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                          onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="p-2 text-gray-600 hover:text-gray-900"
                          aria-label="Giảm số lượng">

                            <MinusIcon className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                          onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="p-2 text-gray-600 hover:text-gray-900"
                          aria-label="Tăng số lượng">

                            <PlusIcon className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="font-semibold text-red-600">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>

                    {/* Remove */}
                    <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 transition-colors"
                    aria-label="Xóa sản phẩm">

                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 mt-4 text-blue-600 hover:text-blue-700 font-medium">

              <ArrowLeftIcon className="w-4 h-4" />
              Tiếp tục mua sắm
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Tóm tắt đơn hàng
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Tạm tính</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Phí vận chuyển</span>
                  <span className="text-green-600">Miễn phí</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between">
                  <span className="font-semibold text-gray-900">Tổng cộng</span>
                  <span className="text-xl font-bold text-red-600">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-center transition-colors">

                Tiến hành thanh toán
              </Link>

              <p className="text-xs text-gray-500 text-center mt-4">
                Miễn phí vận chuyển cho đơn hàng từ 500.000₫
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>);

}