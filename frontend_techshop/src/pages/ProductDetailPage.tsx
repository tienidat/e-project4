import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronRightIcon,
  MinusIcon,
  PlusIcon,
  ShoppingCartIcon,
  TruckIcon,
  ShieldCheckIcon,
  RotateCcwIcon,
} from 'lucide-react';
import { productsApi, reviewsApi } from '../api/client';
import { mappers } from '../api/mappers';
import { formatPrice, formatDate } from '../types';
import { StarRating } from '../components/ui/StarRating';
import { ProductCard } from '../components/ui/ProductCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

type TabType = 'description' | 'specs' | 'reviews';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<TabType>('description');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      try {
        const [prodRes, revRes] = await Promise.all([
          productsApi.getById(id),
          reviewsApi.getByProduct(id),
        ]);
        const p = prodRes && (prodRes as any).id ? mappers.toProduct(prodRes) : null;
        setProduct(p);
        setReviews(Array.isArray(revRes) ? revRes.map(mappers.toReview) : []);

        if (p?.category) {
          const allRes = await productsApi.getAll({ category: p.category, page: 0, size: 20 });
          const content = (allRes as any)?.content ?? (Array.isArray(allRes) ? allRes : []);
          const list = (content as any[]).map(mappers.toProduct).filter((x) => String(x.id) !== String(id));
          setRelatedProducts(list.slice(0, 4));
        }
      } catch {
        setProduct(null);
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleSubmitReview = async () => {
    if (!isAuthenticated || !id) return;
    setSubmittingReview(true);
    try {
      await reviewsApi.create({ productId: Number(id), rating: newRating, comment: newComment });
      toast.success('Gửi đánh giá thành công. Đánh giá sẽ hiển thị sau khi được duyệt.');
      setNewComment('');
      const revRes = await reviewsApi.getByProduct(id);
      setReviews(Array.isArray(revRes) ? revRes.map(mappers.toReview) : []);
    } catch (e: any) {
      toast.error(e.message || 'Gửi đánh giá thất bại');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Không tìm thấy sản phẩm</h1>
          <Link to="/products" className="text-blue-600 hover:text-blue-700">← Quay lại danh sách sản phẩm</Link>
        </div>
      </div>
    );
  }

  const discountPercent = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
  const handleAddToCart = () => addToCart(product, quantity);
  const handleQuantityChange = (delta: number) => setQuantity((prev) => Math.max(1, Math.min(prev + delta, product.inStock)));
  const averageRating = reviews.length > 0 ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : product.rating;
  const images = product.images?.length ? product.images : (product.image ? [product.image] : ['https://picsum.photos/400/400']);
  const specs = product.specs || {};

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-blue-600">Trang chủ</Link>
          <ChevronRightIcon className="w-4 h-4" />
          <Link to={`/products/${product.category}`} className="hover:text-blue-600">{product.category === 'phone' ? 'Điện thoại' : 'Laptop'}</Link>
          <ChevronRightIcon className="w-4 h-4" />
          <span className="text-gray-900 font-medium truncate">{product.name}</span>
        </nav>

        <div className="bg-white rounded-xl shadow-sm p-4 lg:p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <motion.div key={selectedImage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-4">
                <img src={images[selectedImage] || images[0]} alt={product.name} className="w-full h-full object-cover" />
              </motion.div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img: string, index: number) => (
                  <button key={index} onClick={() => setSelectedImage(index)} className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === index ? 'border-blue-600' : 'border-transparent'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wide mb-2">{product.brand}</p>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <StarRating rating={averageRating} showValue />
                <span className="text-sm text-gray-500">({reviews.length} đánh giá)</span>
                <span className="text-sm text-gray-500">Đã bán {(product.sold || 0).toLocaleString('vi-VN')}</span>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-red-600">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                    <span className="px-2 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded">-{discountPercent}%</span>
                  </>
                )}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Thông số nổi bật</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {specs.cpu && <div><span className="text-gray-500">CPU:</span> <span className="font-medium">{specs.cpu}</span></div>}
                  {specs.ram && <div><span className="text-gray-500">RAM:</span> <span className="font-medium">{specs.ram}</span></div>}
                  {specs.storage && <div><span className="text-gray-500">Bộ nhớ:</span> <span className="font-medium">{specs.storage}</span></div>}
                  {specs.screen && <div><span className="text-gray-500">Màn hình:</span> <span className="font-medium">{specs.screen}</span></div>}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1} className="p-3 text-gray-600 hover:text-gray-900 disabled:opacity-50"><MinusIcon className="w-5 h-5" /></button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button onClick={() => handleQuantityChange(1)} disabled={quantity >= product.inStock} className="p-3 text-gray-600 hover:text-gray-900 disabled:opacity-50"><PlusIcon className="w-5 h-5" /></button>
                </div>
                <button onClick={handleAddToCart} className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
                  <ShoppingCartIcon className="w-5 h-5" /> Thêm vào giỏ hàng
                </button>
              </div>
              <p className="text-sm text-gray-600 mb-6">Còn <span className="font-semibold text-green-600">{product.inStock}</span> sản phẩm</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><TruckIcon className="w-5 h-5 text-blue-600" /><span className="text-sm">Miễn phí vận chuyển</span></div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><ShieldCheckIcon className="w-5 h-5 text-blue-600" /><span className="text-sm">Bảo hành chính hãng</span></div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><RotateCcwIcon className="w-5 h-5 text-blue-600" /><span className="text-sm">Đổi trả 30 ngày</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button onClick={() => setActiveTab('description')} className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'description' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Mô tả</button>
              <button onClick={() => setActiveTab('specs')} className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'specs' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Thông số kỹ thuật</button>
              <button onClick={() => setActiveTab('reviews')} className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'reviews' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Đánh giá ({reviews.length})</button>
            </nav>
          </div>
          <div className="p-6">
            {activeTab === 'description' && <div className="prose max-w-none"><p className="text-gray-700 leading-relaxed">{product.description || 'Không có mô tả.'}</p></div>}
            {activeTab === 'specs' && (
              <table className="w-full">
                <tbody>
                  {Object.entries(specs).map(([key, value]: [string, any]) => (
                    <tr key={key} className="border-b border-gray-100">
                      <td className="py-3 text-gray-500 capitalize w-1/3">{key === 'cpu' ? 'CPU' : key === 'ram' ? 'RAM' : key === 'storage' ? 'Bộ nhớ' : key === 'screen' ? 'Màn hình' : key === 'battery' ? 'Pin' : key === 'os' ? 'Hệ điều hành' : key}</td>
                      <td className="py-3 font-medium">{String(value)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center gap-8 mb-8 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900">{averageRating.toFixed(1)}</div>
                    <StarRating rating={averageRating} size="lg" />
                    <p className="text-sm text-gray-500 mt-1">{reviews.length} đánh giá</p>
                  </div>
                </div>
                <div className="space-y-6 mb-8">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-100 pb-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-semibold">{(review.userName || 'U').charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{review.userName}</p>
                          <p className="text-sm text-gray-500">{formatDate(review.createdAt)}</p>
                        </div>
                      </div>
                      <StarRating rating={review.rating} size="sm" />
                      <p className="mt-2 text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
                {isAuthenticated ? (
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Viết đánh giá</h4>
                    <div className="mb-4">
                      <label className="block text-sm text-gray-600 mb-2">Đánh giá của bạn</label>
                      <StarRating rating={newRating} interactive onRatingChange={setNewRating} size="lg" />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm text-gray-600 mb-2">Nhận xét</label>
                      <textarea value={newComment} onChange={(e) => setNewComment(e.target.value)} rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm..." />
                    </div>
                    <button onClick={handleSubmitReview} disabled={submittingReview || !newComment.trim()} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors">
                      {submittingReview ? 'Đang gửi...' : 'Gửi đánh giá'}
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-6 border-t border-gray-200">
                    <p className="text-gray-600 mb-4">Đăng nhập để viết đánh giá</p>
                    <Link to="/login" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors inline-block">Đăng nhập</Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Sản phẩm liên quan</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((p, index) => <ProductCard key={p.id} product={p} index={index} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
