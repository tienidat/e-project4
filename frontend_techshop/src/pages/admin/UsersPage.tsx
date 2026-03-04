import React, { useState, useEffect } from 'react';
import {
  SearchIcon,
  LockIcon,
  UnlockIcon,
  ShieldIcon,
  UserIcon,
} from 'lucide-react';
import { adminApi } from '../../api/client';
import { mappers } from '../../api/mappers';
import { User, formatDate } from '../../types';
import { toast } from 'sonner';

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const loadUsers = async () => {
    try {
      const res = await adminApi.users.getAll({
        search: searchQuery || undefined,
        page: 0,
        size: 100,
      });
      const content = (res as any)?.content ?? (Array.isArray(res) ? res : []);
      setUsers((content as any[]).map(mappers.toUser));
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => loadUsers(), searchQuery ? 300 : 0);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const toggleLock = async (user: User) => {
    const newLocked = !user.isLocked;
    try {
      await adminApi.users.toggleLock(Number(user.id), newLocked);
      setUsers(users.map((u) => (u.id === user.id ? { ...u, isLocked: newLocked } : u)));
      toast.success(newLocked ? 'Đã khóa tài khoản' : 'Đã mở khóa tài khoản');
    } catch (e: any) {
      toast.error(e?.message || 'Cập nhật thất bại');
    }
  };

  const toggleRole = async (user: User) => {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    try {
      await adminApi.users.updateRole(Number(user.id), newRole);
      setUsers(users.map((u) => (u.id === user.id ? { ...u, role: newRole } : u)));
      toast.success('Đã cập nhật quyền người dùng');
    } catch (e: any) {
      toast.error(e?.message || 'Cập nhật thất bại');
    }
  };

  if (loading && users.length === 0) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Quản lý người dùng</h1>

      <div className="bg-white p-4 rounded-xl shadow-sm">
        <div className="relative">
          <input
            type="text"
            placeholder="Tìm kiếm theo tên, email, số điện thoại..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <SearchIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Người dùng</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Thông tin liên hệ</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vai trò</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày tham gia</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                        {user.name?.charAt(0)?.toUpperCase() || '?'}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">ID: {user.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{user.email}</div>
                    <div className="text-xs text-gray-500">{user.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {user.role === 'admin' ? <ShieldIcon className="w-3 h-3" /> : <UserIcon className="w-3 h-3" />}
                      {user.role === 'admin' ? 'Admin' : 'User'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(user.createdAt)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.isLocked ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {user.isLocked ? 'Đã khóa' : 'Hoạt động'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => toggleRole(user)}
                        className="text-blue-600 hover:text-blue-900 p-1"
                        title={user.role === 'admin' ? 'Chuyển thành User' : 'Chuyển thành Admin'}
                      >
                        <ShieldIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleLock(user)}
                        className={`${user.isLocked ? 'text-green-600' : 'text-red-600'} hover:opacity-80 p-1`}
                        title={user.isLocked ? 'Mở khóa' : 'Khóa tài khoản'}
                      >
                        {user.isLocked ? <UnlockIcon className="w-4 h-4" /> : <LockIcon className="w-4 h-4" />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
