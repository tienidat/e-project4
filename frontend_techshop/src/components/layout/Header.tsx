import React, { useState, Component } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SearchIcon,
  ShoppingCartIcon,
  UserIcon,
  MenuIcon,
  XIcon,
  PhoneIcon,
  MailIcon,
  ChevronDownIcon,
  LogOutIcon,
  PackageIcon,
  SettingsIcon } from
'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
export function Header() {
  const { currentUser, isAuthenticated, isAdmin, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };
  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };
  const navLinks = [
  {
    href: '/',
    label: 'Trang chủ'
  },
  {
    href: '/products/phone',
    label: 'Điện thoại'
  },
  {
    href: '/products/laptop',
    label: 'Laptop'
  },
  {
    href: '/products',
    label: 'Tất cả sản phẩm'
  }];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href="tel:1900123456"
              className="flex items-center gap-1 hover:text-orange-400 transition-colors">

              <PhoneIcon className="w-3 h-3" />
              <span>1900 123 456</span>
            </a>
            <a
              href="mailto:support@techshop.vn"
              className="hidden sm:flex items-center gap-1 hover:text-orange-400 transition-colors">

              <MailIcon className="w-3 h-3" />
              <span>support@techshop.vn</span>
            </a>
          </div>
          <div className="text-gray-400 text-xs">
            Miễn phí vận chuyển đơn từ 500.000₫
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-blue-600">
              Tech<span className="text-orange-500">Shop</span>
            </h1>
          </Link>

          {/* Search Bar - Desktop */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl">

            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm điện thoại, laptop..."
                className="w-full pl-4 pr-12 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />

              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-blue-600 transition-colors"
                aria-label="Tìm kiếm">

                <SearchIcon className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors"
              aria-label={`Giỏ hàng (${totalItems} sản phẩm)`}>

              <ShoppingCartIcon className="w-6 h-6" />
              {totalItems > 0 &&
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              }
            </Link>

            {/* User Menu */}
            {isAuthenticated ?
            <div className="relative">
                <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-2 text-gray-700 hover:text-blue-600 transition-colors"
                aria-expanded={isUserMenuOpen}
                aria-haspopup="true">

                  <UserIcon className="w-6 h-6" />
                  <span className="hidden lg:block text-sm font-medium max-w-[100px] truncate">
                    {currentUser?.name}
                  </span>
                  <ChevronDownIcon className="w-4 h-4 hidden lg:block" />
                </button>

                <AnimatePresence>
                  {isUserMenuOpen &&
                <>
                      <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsUserMenuOpen(false)} />

                      <motion.div
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    exit={{
                      opacity: 0,
                      y: 10
                    }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-20">

                        <div className="px-4 py-2 border-b border-gray-100">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {currentUser?.name}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {currentUser?.email}
                          </p>
                        </div>
                        <Link
                      to="/orders"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">

                          <PackageIcon className="w-4 h-4" />
                          Đơn hàng của tôi
                        </Link>
                        {isAdmin &&
                    <Link
                      to="/admin"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-blue-600 hover:bg-blue-50">

                            <SettingsIcon className="w-4 h-4" />
                            Quản trị
                          </Link>
                    }
                        <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">

                          <LogOutIcon className="w-4 h-4" />
                          Đăng xuất
                        </button>
                      </motion.div>
                    </>
                }
                </AnimatePresence>
              </div> :

            <div className="hidden sm:flex items-center gap-2">
                <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">

                  Đăng nhập
                </Link>
                <Link
                to="/register"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">

                  Đăng ký
                </Link>
              </div>
            }

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
              aria-label="Menu">

              {isMobileMenuOpen ?
              <XIcon className="w-6 h-6" /> :

              <MenuIcon className="w-6 h-6" />
              }
            </button>
          </div>
        </div>

        {/* Search Bar - Mobile */}
        <form onSubmit={handleSearch} className="md:hidden mt-3">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm..."
              className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />

            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-500"
              aria-label="Tìm kiếm">

              <SearchIcon className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>

      {/* Navigation - Desktop */}
      <nav className="hidden md:block border-t border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) =>
            <li key={link.href}>
                <Link
                to={link.href}
                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-white transition-colors">

                  {link.label}
                </Link>
              </li>
            )}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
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
          className="md:hidden border-t border-gray-100 bg-white">

            <nav className="px-4 py-2">
              <ul className="space-y-1">
                {navLinks.map((link) =>
              <li key={link.href}>
                    <Link
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg">

                      {link.label}
                    </Link>
                  </li>
              )}
                {!isAuthenticated &&
              <>
                    <li className="border-t border-gray-100 pt-2 mt-2">
                      <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg">

                        Đăng nhập
                      </Link>
                    </li>
                    <li>
                      <Link
                    to="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg text-center">

                        Đăng ký
                      </Link>
                    </li>
                  </>
              }
              </ul>
            </nav>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}