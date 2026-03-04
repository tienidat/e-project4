import React, { useState, useEffect } from 'react';
import {
  PlusIcon,
  EditIcon,
  TrashIcon,
  SmartphoneIcon,
  LaptopIcon,
  HeadphonesIcon,
  WatchIcon,
  TabletIcon,
  XIcon,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { categoriesApi } from '../../api/client';
import { mappers } from '../../api/mappers';
import { Category } from '../../types';
import { toast } from 'sonner';

const iconMap: Record<string, any> = {
  Smartphone: SmartphoneIcon,
  Laptop: LaptopIcon,
  Headphones: HeadphonesIcon,
  Watch: WatchIcon,
  Tablet: TabletIcon,
};
const iconOptions = Object.keys(iconMap);

const defaultFormState = {
  name: '',
  slug: '',
  icon: 'Smartphone',
  productCount: 0,
};

const generateSlug = (str: string) => {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/([^0-9a-z-\s])/g, '')
    .replace(/(\s+)/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState(defaultFormState);

  const loadCategories = async () => {
    try {
      const res = await categoriesApi.getAll();
      const list = Array.isArray(res) ? res : [];
      setCategories(list.map(mappers.toCategory));
    } catch {
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa danh mục này?')) return;
    try {
      await categoriesApi.delete(Number(id));
      setCategories(categories.filter((c) => c.id !== id));
      toast.success('Đã xóa danh mục');
    } catch (e: any) {
      toast.error(e?.message || 'Xóa thất bại');
    }
  };

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setFormData(defaultFormState);
    setShowModal(true);
  };

  const handleOpenEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      slug: category.slug,
      icon: category.icon,
      productCount: category.productCount,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingCategory(null);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setFormData((prev) => ({
      ...prev,
      name,
      slug: generateSlug(name),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.slug) {
      toast.error('Vui lòng nhập tên và slug danh mục');
      return;
    }
    const payload = { name: formData.name, slug: formData.slug, icon: formData.icon };
    try {
      if (editingCategory) {
        const res = await categoriesApi.update(Number(editingCategory.id), payload);
        const updated = mappers.toCategory((res as any)?.data ?? res);
        setCategories(categories.map((c) => (c.id === editingCategory.id ? updated : c)));
        toast.success('Đã cập nhật danh mục');
      } else {
        const res = await categoriesApi.create(payload);
        const created = mappers.toCategory((res as any)?.data ?? res);
        setCategories([...categories, created]);
        toast.success('Đã thêm danh mục mới');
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
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Quản lý danh mục</h1>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          Thêm danh mục
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const Icon = iconMap[category.icon] || SmartphoneIcon;
          return (
            <div
              key={category.id}
              className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.productCount} sản phẩm</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleOpenEdit(category)}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <EditIcon className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleDelete(category.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50" onClick={handleCloseModal} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden z-10"
            >
              <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  {editingCategory ? 'Chỉnh sửa danh mục' : 'Thêm danh mục mới'}
                </h2>
                <button onClick={handleCloseModal} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                  <XIcon className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tên danh mục *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleNameChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ví dụ: Điện thoại"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ví dụ: dien-thoai"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Biểu tượng (Icon)</label>
                  <div className="flex items-center gap-4">
                    <select
                      value={formData.icon}
                      onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {iconOptions.map((iconName) => (
                        <option key={iconName} value={iconName}>{iconName}</option>
                      ))}
                    </select>
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600">
                      {React.createElement(iconMap[formData.icon] || SmartphoneIcon, { className: 'w-5 h-5' })}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-3 pt-4 mt-2 border-t border-gray-100">
                  <button type="button" onClick={handleCloseModal} className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Hủy
                  </button>
                  <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                    Lưu danh mục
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
