# TechShop Backend API Endpoints

Base URL: `http://localhost:8080/api`

## Auth
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | /auth/login | Đăng nhập `{email, password}` |
| POST | /auth/register | Đăng ký `{name, email, phone, password, address?}` |

## Products
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | /products?category=&search=&page=0&size=12 | Danh sách sản phẩm |
| GET | /products/{id} | Chi tiết sản phẩm |
| POST | /products | Tạo sản phẩm (Admin) |
| PUT | /products/{id} | Cập nhật sản phẩm (Admin) |
| DELETE | /products/{id} | Xóa sản phẩm (Admin) |
| PATCH | /products/{id}/stock | Cập nhật tồn kho `{inStock}` (Admin) |

**ProductRequest**: name, price, originalPrice?, image?, images?, categoryId? | categorySlug?, brand, specs?, description?, inStock?, isNew?, isBestSeller?

## Categories
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | /categories | Danh sách danh mục |
| GET | /categories/{id} | Chi tiết danh mục |
| POST | /categories | Tạo danh mục (Admin) |
| PUT | /categories/{id} | Cập nhật danh mục (Admin) |
| DELETE | /categories/{id} | Xóa danh mục (Admin) |

**CategoryRequest**: name, slug, icon? (Smartphone, Laptop, Headphones, Watch, Tablet)

## Orders
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | /orders | Tạo đơn hàng |
| GET | /orders/my-orders?page=0&size=10 | Đơn hàng của tôi |
| GET | /orders/{id} | Chi tiết đơn hàng |

**OrderRequest**: items[{productId, quantity}], shippingInfo{name, phone, email, address, note?}, paymentMethod: "cod" | "momo"

## Reviews
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | /reviews/product/{productId} | Đánh giá đã duyệt của sản phẩm |
| POST | /reviews | Tạo đánh giá (cần đăng nhập) |
| GET | /reviews?approved=&page=&size= | Tất cả đánh giá (Admin) |
| PATCH | /reviews/{id}/approve | Duyệt đánh giá (Admin) |
| PATCH | /reviews/{id}/reject | Ẩn đánh giá (Admin) |
| DELETE | /reviews/{id} | Xóa đánh giá (Admin) |

## Admin
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | /admin/dashboard/stats | Thống kê: totalProducts, totalOrders, totalUsers, totalRevenue |
| GET | /admin/dashboard/revenue?months=6 | Doanh thu theo tháng |
| GET | /admin/dashboard/top-products?limit=5 | Sản phẩm bán chạy |
| GET | /admin/dashboard/recent-orders?limit=5 | Đơn hàng gần đây |
| GET | /admin/orders?status=&search=&page=&size= | Danh sách đơn hàng |
| PATCH | /admin/orders/{id}/status | Cập nhật trạng thái `{status}` |
| GET | /admin/users?search=&page=&size= | Danh sách người dùng |
| PATCH | /admin/users/{id}/lock | Khóa/mở khóa `{isLocked}` |
| PATCH | /admin/users/{id}/role | Đổi vai trò `{role: "user"|"admin"}` |

## Upload
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | /upload/image | Upload ảnh (Admin), form-data: file |

## Response Format
- Success: `{ success: true, message, data }` hoặc trực tiếp data (Page, List)
- Error: `{ success: false, message }`
