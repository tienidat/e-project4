import React, { useState, useEffect } from 'react';
import {
  PlusIcon,
  SearchIcon,
  EditIcon,
  TrashIcon,
  EyeIcon,
  EyeOffIcon,
  XIcon,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { productsApi } from '../../api/client';
import { mappers } from '../../api/mappers';
import { formatPrice, Product } from '../../types';
import { toast } from 'sonner';

const defaultFormState = {
  name: '',
  price: 0,
  originalPrice: 0,
  category: 'phone' as 'phone' | 'laptop',
  brand: '',
  image: '',
  inStock: 0,
  description: '',
  specs: {
    cpu: '',
    ram: '',
    storage: '',
    screen: '',
    battery: '',
    os: '',
  },
  isNew: false,
  isBestSeller: false,
};

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState(defaultFormState);

  const loadProducts = async () => {
    try {
      const res = await productsApi.getAll({ page: 0, size: 1000 });
      const content = (res as any)?.content ?? (Array.isArray(res) ? res : []);
      setProducts((content as any[]).map(mappers.toProduct));
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) return;
    try {
      await productsApi.delete(Number(id));
      setProducts(products.filter((p) => p.id !== id));
      toast.success('Đã xóa sản phẩm');
    } catch (e: any) {
      toast.error(e?.message || 'Xóa thất bại');
    }
  };

  const toggleVisibility = async (product: Product) => {
    const newStock = product.inStock > 0 ? 0 : 10;
    try {
      await productsApi.updateStock(Number(product.id), newStock);
      setProducts(
        products.map((p) =>
          p.id === product.id ? { ...p, inStock: newStock } : p
        )
      );
      toast.success('Đã cập nhật trạng thái sản phẩm');
    } catch (e: any) {
      toast.error(e?.message || 'Cập nhật thất bại');
    }
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData(defaultFormState);
    setShowModal(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice || 0,
      category: product.category,
      brand: product.brand,
      image: product.image,
      inStock: product.inStock,
      description: product.description,
      specs: {
        cpu: product.specs?.cpu || '',
        ram: product.specs?.ram || '',
        storage: product.specs?.storage || '',
        screen: product.specs?.screen || '',
        battery: product.specs?.battery || '',
        os: product.specs?.os || '',
      },
      isNew: product.isNew,
      isBestSeller: product.isBestSeller,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProduct(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || formData.price <= 0) {
      toast.error('Vui lòng nhập tên và giá sản phẩm hợp lệ');
      return;
    }
    const payload = {
      name: formData.name,
      price: formData.price,
      originalPrice: formData.originalPrice || undefined,
      categorySlug: formData.category,
      brand: formData.brand,
      image: formData.image || undefined,
      description: formData.description || undefined,
      specs: formData.specs,
      inStock: formData.inStock,
      isNew: formData.isNew,
      isBestSeller: formData.isBestSeller,
    };
    try {
      if (editingProduct) {
        const res = await productsApi.update(Number(editingProduct.id), payload);
        const updated = mappers.toProduct((res as any)?.data ?? res);
        setProducts(products.map((p) => (p.id === editingProduct.id ? updated : p)));
        toast.success('Đã cập nhật sản phẩm');
      } else {
        const res = await productsApi.create(payload);
        const created = mappers.toProduct((res as any)?.data ?? res);
        setProducts([created, ...products]);
        toast.success('Đã thêm sản phẩm mới');
      }
      handleCloseModal();
    } catch (err: any) {
      toast.error(err?.message || 'Lưu thất bại');
    }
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Quản lý sản phẩm</h1>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          Thêm sản phẩm
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <SearchIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Tất cả danh mục</option>
          <option value="phone">Điện thoại</option>
          <option value="laptop">Laptop</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sản phẩm</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Danh mục</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Giá bán</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kho</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Đã bán</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                      <div>
                        <p className="text-sm font-medium text-gray-900 line-clamp-1 max-w-[200px]">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                    {product.category === 'phone' ? 'Điện thoại' : 'Laptop'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{formatPrice(product.price)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.inStock}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.sold}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => toggleVisibility(product)}
                        className={`p-1.5 rounded hover:bg-gray-100 ${product.inStock > 0 ? 'text-green-600' : 'text-gray-400'}`}
                        title={product.inStock > 0 ? 'Đang hiện' : 'Đang ẩn'}
                      >
                        {product.inStock > 0 ? <EyeIcon className="w-4 h-4" /> : <EyeOffIcon className="w-4 h-4" />}
                      </button>
                      <button onClick={() => handleOpenEdit(product)} className="p-1.5 text-blue-600 rounded hover:bg-blue-50" title="Chỉnh sửa">
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="p-1.5 text-red-600 rounded hover:bg-red-50" title="Xóa">
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50" onClick={handleCloseModal} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10"
            >
              <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-bold text-gray-900">{editingProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
                <button onClick={handleCloseModal} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                  <XIcon className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tên sản phẩm *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Nhập tên sản phẩm..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Giá bán (VNĐ) *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.price || ''}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Ví dụ: 29990000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Giá gốc (VNĐ)</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.originalPrice || ''}
                      onChange={(e) => setFormData({ ...formData, originalPrice: Number(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Tùy chọn"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Danh mục</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as 'phone' | 'laptop' })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="phone">Điện thoại</option>
                      <option value="laptop">Laptop</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Thương hiệu</label>
                    <input
                      type="text"
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Apple, Samsung..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hình ảnh URL</label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Số lượng tồn kho</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.inStock}
                      onChange={(e) => setFormData({ ...formData, inStock: Number(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả sản phẩm</label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Mô tả chi tiết..."
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Thông số kỹ thuật</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(['cpu', 'ram', 'storage', 'screen', 'battery', 'os'] as const).map((key) => (
                      <div key={key}>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {key === 'cpu' ? 'CPU' : key === 'ram' ? 'RAM' : key === 'storage' ? 'Bộ nhớ (Storage)' : key === 'screen' ? 'Màn hình' : key === 'battery' ? 'Pin' : 'Hệ điều hành'}
                        </label>
                        <input
                          type="text"
                          value={formData.specs[key]}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              specs: { ...formData.specs, [key]: e.target.value },
                            })
                          }
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isNew}
                      onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                      className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Sản phẩm mới</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isBestSeller}
                      onChange={(e) => setFormData({ ...formData, isBestSeller: e.target.checked })}
                      className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Bán chạy</span>
                  </label>
                </div>
                <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
                  <button type="button" onClick={handleCloseModal} className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Hủy
                  </button>
                  <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                    Lưu sản phẩm
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
