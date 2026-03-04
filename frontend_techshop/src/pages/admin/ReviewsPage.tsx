import React, { useState, useEffect } from 'react';
import { CheckCircleIcon, XCircleIcon, TrashIcon, StarIcon } from 'lucide-react';
import { adminApi } from '../../api/client';
import { mappers } from '../../api/mappers';
import { formatDate } from '../../types';
import { toast } from 'sonner';

export function ReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');

  const loadReviews = async () => {
    try {
      const approvedParam = filter === 'all' ? undefined : filter === 'approved';
      const res = await adminApi.reviews.getAll({
        approved: approvedParam,
        page: 0,
        size: 100,
      });
      const content = (res as any)?.content ?? (Array.isArray(res) ? res : []);
      setReviews((content as any[]).map(mappers.toReview));
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    loadReviews();
  }, [filter]);

  const handleApprove = async (id: string) => {
    try {
      await adminApi.reviews.approve(id);
      setReviews(reviews.map((r) => (r.id === id ? { ...r, isApproved: true } : r)));
      toast.success('Đã duyệt đánh giá');
    } catch (e: any) {
      toast.error(e?.message || 'Duyệt thất bại');
    }
  };

  const handleReject = async (id: string) => {
    try {
      await adminApi.reviews.reject(id);
      setReviews(reviews.map((r) => (r.id === id ? { ...r, isApproved: false } : r)));
      toast.success('Đã ẩn đánh giá');
    } catch (e: any) {
      toast.error(e?.message || 'Ẩn thất bại');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa đánh giá này?')) return;
    try {
      await adminApi.reviews.delete(id);
      setReviews(reviews.filter((r) => r.id !== id));
      toast.success('Đã xóa đánh giá');
    } catch (e: any) {
      toast.error(e?.message || 'Xóa thất bại');
    }
  };

  if (loading && reviews.length === 0) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Quản lý đánh giá</h1>

      <div className="flex gap-4 border-b border-gray-200">
        <button
          onClick={() => setFilter('all')}
          className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
            filter === 'all' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Tất cả
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
            filter === 'pending' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Chờ duyệt
        </button>
        <button
          onClick={() => setFilter('approved')}
          className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
            filter === 'approved' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Đã duyệt
        </button>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-gray-900">{review.userName}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-500">{formatDate(review.createdAt)}</span>
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full ${
                      review.isApproved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {review.isApproved ? 'Đã duyệt' : 'Chờ duyệt'}
                  </span>
                </div>

                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon
                      key={i}
                      className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>

                <p className="text-gray-700">{review.comment}</p>
                <p className="text-sm text-gray-500 mt-2">Sản phẩm ID: {review.productId}</p>
              </div>

              <div className="flex items-center gap-2">
                {!review.isApproved && (
                  <button
                    onClick={() => handleApprove(review.id)}
                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                    title="Duyệt"
                  >
                    <CheckCircleIcon className="w-5 h-5" />
                  </button>
                )}
                {review.isApproved && (
                  <button
                    onClick={() => handleReject(review.id)}
                    className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                    title="Ẩn"
                  >
                    <XCircleIcon className="w-5 h-5" />
                  </button>
                )}
                <button
                  onClick={() => handleDelete(review.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Xóa"
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {reviews.length === 0 && (
          <div className="text-center py-12 text-gray-500">Không có đánh giá nào</div>
        )}
      </div>
    </div>
  );
}
