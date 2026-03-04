import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  SmartphoneIcon,
  LaptopIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ShieldCheckIcon,
  TruckIcon,
  HeadphonesIcon,
  BadgeCheckIcon,
} from 'lucide-react';
import { productsApi, categoriesApi } from '../api/client';
import { mappers } from '../api/mappers';
import { ProductCard } from '../components/ui/ProductCard';

const bannerSlides = [
  { id: 1, title: 'iPhone 15 Pro Max', subtitle: 'Titan. Mạnh mẽ. Đẹp hoàn hảo.', cta: 'Mua ngay', bg: 'from-gray-900 to-gray-700', image: 'https://picsum.photos/600/400?random=301' },
  { id: 2, title: 'Samsung Galaxy S24 Ultra', subtitle: 'Galaxy AI - Kỷ nguyên mới của smartphone', cta: 'Khám phá', bg: 'from-blue-900 to-blue-700', image: 'https://picsum.photos/600/400?random=302' },
  { id: 3, title: 'MacBook Pro M3', subtitle: 'Hiệu năng đỉnh cao cho sáng tạo', cta: 'Tìm hiểu thêm', bg: 'from-purple-900 to-purple-700', image: 'https://picsum.photos/600/400?random=303' },
];

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [pageRes, catRes] = await Promise.all([
          productsApi.getAll({ page: 0, size: 24 }),
          categoriesApi.getAll(),
        ]);
        const content = pageRes?.content ?? (Array.isArray(pageRes) ? pageRes : []);
        setProducts((content as any[]).map(mappers.toProduct));
        setCategories((Array.isArray(catRes) ? catRes : []).map(mappers.toCategory));
      } catch {
        setProducts([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((p) => (p + 1) % bannerSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const newProducts = products.filter((p) => p.isNew).slice(0, 8);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 8);
  const firstNew = newProducts[0];
  const firstPhone = products.find((p) => p.category === 'phone');
  const firstLaptop = products.find((p) => p.category === 'laptop');

  const slides = bannerSlides.map((s, i) => ({
    ...s,
    link: i === 0 && firstNew ? `/product/${firstNew.id}` : i === 1 && firstPhone ? `/product/${firstPhone.id}` : i === 2 && firstLaptop ? `/product/${firstLaptop.id}` : '/products',
  }));

  const getCatCount = (slug: string) => categories.find((c) => c.slug === slug)?.productCount ?? 0;

  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative overflow-hidden">
        <div className="relative h-[300px] sm:h-[400px] lg:h-[500px]">
          {slides.map((slide, index) => (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{ opacity: index === currentSlide ? 1 : 0, x: index === currentSlide ? 0 : index < currentSlide ? -100 : 100 }}
              transition={{ duration: 0.5 }}
              className={`absolute inset-0 bg-gradient-to-r ${slide.bg}`}
            >
              <div className="max-w-7xl mx-auto px-4 h-full flex items-center">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
                  <div className="text-white">
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: index === currentSlide ? 1 : 0, y: index === currentSlide ? 0 : 20 }}
                      transition={{ delay: 0.2 }}
                      className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
                    >
                      {slide.title}
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: index === currentSlide ? 1 : 0, y: index === currentSlide ? 0 : 20 }}
                      transition={{ delay: 0.3 }}
                      className="text-lg sm:text-xl text-gray-200 mb-6"
                    >
                      {slide.subtitle}
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: index === currentSlide ? 1 : 0, y: index === currentSlide ? 0 : 20 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Link to={slide.link} className="inline-block px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors">
                        {slide.cta}
                      </Link>
                    </motion.div>
                  </div>
                  <div className="hidden lg:block">
                    <img src={slide.image} alt={slide.title} className="w-full max-w-md mx-auto rounded-lg shadow-2xl" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <button onClick={() => setCurrentSlide((p) => (p - 1 + slides.length) % slides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors" aria-label="Slide trước">
          <ChevronLeftIcon className="w-6 h-6" />
        </button>
        <button onClick={() => setCurrentSlide((p) => (p + 1) % slides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors" aria-label="Slide tiếp">
          <ChevronRightIcon className="w-6 h-6" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? 'bg-white' : 'bg-white/50'}`} aria-label={`Đi đến slide ${index + 1}`} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 gap-4">
            <Link to="/products/phone" className="group flex items-center gap-4 p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl hover:shadow-lg transition-shadow">
              <div className="p-4 bg-blue-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                <SmartphoneIcon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Điện thoại</h3>
                <p className="text-sm text-gray-600">{getCatCount('phone')} sản phẩm</p>
              </div>
            </Link>
            <Link to="/products/laptop" className="group flex items-center gap-4 p-6 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl hover:shadow-lg transition-shadow">
              <div className="p-4 bg-orange-500 rounded-xl text-white group-hover:scale-110 transition-transform">
                <LaptopIcon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Laptop</h3>
                <p className="text-sm text-gray-600">{getCatCount('laptop')} sản phẩm</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* New Products */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Sản phẩm mới nhất</h2>
            <Link to="/products" className="text-blue-600 hover:text-blue-700 font-medium text-sm">Xem tất cả →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(newProducts.length ? newProducts : products.slice(0, 8)).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Bán chạy nhất</h2>
            <Link to="/products" className="text-blue-600 hover:text-blue-700 font-medium text-sm">Xem tất cả →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(bestSellers.length ? bestSellers : products.slice(0, 8)).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      {brands.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Thương hiệu nổi bật</h2>
            <div className="flex flex-wrap justify-center items-center gap-8">
              {brands.map((brand) => (
                <Link key={brand} to={`/products?search=${encodeURIComponent(brand)}`} className="px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-lg font-semibold text-gray-700">{brand}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="py-12 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">Tại sao chọn TechShop?</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <BadgeCheckIcon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Chính hãng 100%</h3>
              <p className="text-sm text-blue-100">Cam kết sản phẩm chính hãng, nguồn gốc rõ ràng</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TruckIcon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Giao hàng nhanh</h3>
              <p className="text-sm text-blue-100">Giao hàng toàn quốc trong 1-3 ngày</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheckIcon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Bảo hành chính hãng</h3>
              <p className="text-sm text-blue-100">Bảo hành theo tiêu chuẩn nhà sản xuất</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <HeadphonesIcon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Hỗ trợ 24/7</h3>
              <p className="text-sm text-blue-100">Đội ngũ tư vấn nhiệt tình, chuyên nghiệp</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
