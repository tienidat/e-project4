import React from 'react';
import { Link } from 'react-router-dom';
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  FacebookIcon,
  YoutubeIcon } from
'lucide-react';
export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">
              Tech<span className="text-orange-500">Shop</span>
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Hệ thống bán lẻ điện thoại và laptop chính hãng hàng đầu Việt Nam
              với hơn 100 cửa hàng trên toàn quốc.
            </p>
            <div className="space-y-2">
              <a
                href="tel:1900123456"
                className="flex items-center gap-2 text-sm hover:text-orange-400 transition-colors">

                <PhoneIcon className="w-4 h-4" />
                1900 123 456
              </a>
              <a
                href="mailto:support@techshop.vn"
                className="flex items-center gap-2 text-sm hover:text-orange-400 transition-colors">

                <MailIcon className="w-4 h-4" />
                support@techshop.vn
              </a>
              <p className="flex items-start gap-2 text-sm">
                <MapPinIcon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                123 Nguyễn Huệ, Q.1, TP.HCM
              </p>
            </div>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Hỗ trợ khách hàng</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/products"
                  className="hover:text-orange-400 transition-colors">

                  Tìm kiếm sản phẩm
                </Link>
              </li>
              <li>
                <Link
                  to="/orders"
                  className="hover:text-orange-400 transition-colors">

                  Tra cứu đơn hàng
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400 transition-colors">
                  Hướng dẫn mua hàng
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400 transition-colors">
                  Phương thức thanh toán
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400 transition-colors">
                  Chính sách vận chuyển
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-white font-semibold mb-4">Chính sách</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-orange-400 transition-colors">
                  Chính sách bảo hành
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400 transition-colors">
                  Chính sách đổi trả
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400 transition-colors">
                  Chính sách bảo mật
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400 transition-colors">
                  Điều khoản sử dụng
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400 transition-colors">
                  Cam kết chính hãng
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Kết nối với chúng tôi
            </h4>
            <div className="flex items-center gap-3 mb-6">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label="Facebook">

                <FacebookIcon className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                aria-label="YouTube">

                <YoutubeIcon className="w-5 h-5" />
              </a>
            </div>
            <h4 className="text-white font-semibold mb-3">
              Phương thức thanh toán
            </h4>
            <div className="flex flex-wrap gap-2">
              <div className="px-3 py-1.5 bg-gray-800 rounded text-xs font-medium">
                COD
              </div>
              <div className="px-3 py-1.5 bg-gray-800 rounded text-xs font-medium">
                VISA
              </div>
              <div className="px-3 py-1.5 bg-gray-800 rounded text-xs font-medium">
                MasterCard
              </div>
              <div className="px-3 py-1.5 bg-gray-800 rounded text-xs font-medium">
                Momo
              </div>
              <div className="px-3 py-1.5 bg-gray-800 rounded text-xs font-medium">
                ZaloPay
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <p className="text-center text-sm text-gray-500">
            © 2024 TechShop. Tất cả quyền được bảo lưu.
          </p>
        </div>
      </div>
    </footer>);

}