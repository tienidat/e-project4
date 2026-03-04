import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FilterIcon, XIcon, ChevronRightIcon } from 'lucide-react';
import { productsApi } from '../api/client';
import { mappers } from '../api/mappers';
import { ProductCard } from '../components/ui/ProductCard';

const priceRanges = [
  { label: 'Dưới 5 triệu', min: 0, max: 5000000 },
  { label: '5 - 10 triệu', min: 5000000, max: 10000000 },
  { label: '10 - 20 triệu', min: 10000000, max: 20000000 },
  { label: '20 - 30 triệu', min: 20000000, max: 30000000 },
  { label: 'Trên 30 triệu', min: 30000000, max: Infinity },
];

const sortOptions = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'price-asc', label: 'Giá thấp đến cao' },
  { value: 'price-desc', label: 'Giá cao đến thấp' },
  { value: 'bestseller', label: 'Bán chạy nhất' },
];

export function ProductListPage() {
  const { category } = useParams<{ category?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const searchQuery = searchParams.get('search') || '';
  const selectedBrands = searchParams.get('brands')?.split(',').filter(Boolean) || [];
  const selectedPriceRange = searchParams.get('price') || '';
  const sortBy = searchParams.get('sort') || 'newest';

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await productsApi.getAll({
          category: category || undefined,
          search: searchQuery || undefined,
          page: 0,
          size: 100,
        });
        const content = res?.content ?? (Array.isArray(res) ? res : []);
        setProducts((content as any[]).map(mappers.toProduct));
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [category, searchQuery]);

  const updateFilters = (key: string, value: string | string[]) => {
    const newParams = new URLSearchParams(searchParams);
    if (Array.isArray(value)) {
      if (value.length > 0) newParams.set(key, value.join(','));
      else newParams.delete(key);
    } else if (value) newParams.set(key, value);
    else newParams.delete(key);
    setSearchParams(newParams);
  };

  const toggleBrand = (brand: string) => {
    const newBrands = selectedBrands.includes(brand) ? selectedBrands.filter((b) => b !== brand) : [...selectedBrands, brand];
    updateFilters('brands', newBrands);
  };

  const clearFilters = () => setSearchParams(new URLSearchParams());

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (category) result = result.filter((p) => p.category === category);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q) || (p.brand || '').toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q));
    }
    if (selectedBrands.length > 0) result = result.filter((p) => selectedBrands.includes(p.brand));
    if (selectedPriceRange) {
      const range = priceRanges.find((r) => r.label === selectedPriceRange);
      if (range) result = result.filter((p) => p.price >= range.min && p.price < range.max);
    }
    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'bestseller': result.sort((a, b) => b.sold - a.sold); break;
      default: result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return result;
  }, [products, category, searchQuery, selectedBrands, selectedPriceRange, sortBy]);

  const allBrands = useMemo(() => [...new Set(products.map((p) => p.brand).filter(Boolean))], [products]);
  const categoryName = category === 'phone' ? 'Điện thoại' : category === 'laptop' ? 'Laptop' : 'Tất cả sản phẩm';
  const hasActiveFilters = selectedBrands.length > 0 || selectedPriceRange || searchQuery;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6 px-4">
        <Link to="/" className="hover:text-blue-600">Trang chủ</Link>
        <ChevronRightIcon className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{categoryName}</span>
      </nav>

      <div className="flex gap-6 px-4">
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm p-4 sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Bộ lọc</h3>
              {hasActiveFilters && <button onClick={clearFilters} className="text-sm text-blue-600 hover:text-blue-700">Xóa tất cả</button>}
            </div>
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Danh mục</h4>
              <div className="space-y-2">
                <Link to="/products" className={`block px-3 py-2 rounded-lg text-sm ${!category ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>Tất cả</Link>
                <Link to="/products/phone" className={`block px-3 py-2 rounded-lg text-sm ${category === 'phone' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>Điện thoại</Link>
                <Link to="/products/laptop" className={`block px-3 py-2 rounded-lg text-sm ${category === 'laptop' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>Laptop</Link>
              </div>
            </div>
            {allBrands.length > 0 && (
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Thương hiệu</h4>
                <div className="space-y-2">
                  {allBrands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => toggleBrand(brand)} className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-gray-700">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Khoảng giá</h4>
              <div className="space-y-2">
                {priceRanges.map((range) => (
                  <button key={range.label} onClick={() => updateFilters('price', selectedPriceRange === range.label ? '' : range.label)} className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${selectedPriceRange === range.label ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>{range.label}</button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{categoryName}</h1>
              <p className="text-sm text-gray-600">{filteredProducts.length} sản phẩm</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setIsFilterOpen(true)} className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium">
                <FilterIcon className="w-4 h-4" /> Bộ lọc
                {hasActiveFilters && <span className="w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">{selectedBrands.length + (selectedPriceRange ? 1 : 0)}</span>}
              </button>
              <select value={sortBy} onChange={(e) => updateFilters('sort', e.target.value)} className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-4">
              {searchQuery && <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Tìm: &quot;{searchQuery}&quot;<button onClick={() => updateFilters('search', '')} className="hover:text-blue-900"><XIcon className="w-4 h-4" /></button></span>}
              {selectedBrands.map((brand) => <span key={brand} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">{brand}<button onClick={() => toggleBrand(brand)} className="hover:text-blue-900"><XIcon className="w-4 h-4" /></button></span>)}
              {selectedPriceRange && <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">{selectedPriceRange}<button onClick={() => updateFilters('price', '')} className="hover:text-blue-900"><XIcon className="w-4 h-4" /></button></span>}
            </div>
          )}

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 mb-4">Không tìm thấy sản phẩm phù hợp</p>
              <button onClick={clearFilters} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Xóa bộ lọc</button>
            </div>
          )}
        </main>
      </div>

      {isFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsFilterOpen(false)} />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="absolute right-0 top-0 bottom-0 w-80 bg-white p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Bộ lọc</h3>
              <button onClick={() => setIsFilterOpen(false)}><XIcon className="w-6 h-6" /></button>
            </div>
            {allBrands.length > 0 && (
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Thương hiệu</h4>
                <div className="space-y-2">
                  {allBrands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => toggleBrand(brand)} className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-gray-700">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Khoảng giá</h4>
              <div className="space-y-2">
                {priceRanges.map((range) => (
                  <button key={range.label} onClick={() => updateFilters('price', selectedPriceRange === range.label ? '' : range.label)} className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${selectedPriceRange === range.label ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>{range.label}</button>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={clearFilters} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium">Xóa tất cả</button>
              <button onClick={() => setIsFilterOpen(false)} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Áp dụng</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
