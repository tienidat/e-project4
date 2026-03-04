import { Product, Category, User, Order, Review } from '../types';

export const products: Product[] = [
// Phones
{
  id: 'phone-1',
  name: 'iPhone 15 Pro Max 256GB',
  price: 34990000,
  originalPrice: 36990000,
  image: 'https://picsum.photos/400/400?random=1',
  images: [
  'https://picsum.photos/400/400?random=1',
  'https://picsum.photos/400/400?random=101',
  'https://picsum.photos/400/400?random=102'],

  category: 'phone',
  brand: 'Apple',
  specs: {
    cpu: 'Apple A17 Pro',
    ram: '8GB',
    storage: '256GB',
    screen: '6.7" Super Retina XDR OLED',
    battery: '4422 mAh',
    os: 'iOS 17'
  },
  description:
  'iPhone 15 Pro Max với chip A17 Pro mạnh mẽ, camera 48MP chuyên nghiệp, khung titan bền bỉ và cổng USB-C tiện lợi.',
  rating: 4.9,
  reviewCount: 256,
  sold: 1520,
  inStock: 50,
  isNew: true,
  isBestSeller: true,
  createdAt: '2024-01-15'
},
{
  id: 'phone-2',
  name: 'iPhone 15 128GB',
  price: 22990000,
  originalPrice: 24990000,
  image: 'https://picsum.photos/400/400?random=2',
  images: [
  'https://picsum.photos/400/400?random=2',
  'https://picsum.photos/400/400?random=103',
  'https://picsum.photos/400/400?random=104'],

  category: 'phone',
  brand: 'Apple',
  specs: {
    cpu: 'Apple A16 Bionic',
    ram: '6GB',
    storage: '128GB',
    screen: '6.1" Super Retina XDR OLED',
    battery: '3349 mAh',
    os: 'iOS 17'
  },
  description:
  'iPhone 15 với Dynamic Island, camera 48MP, chip A16 Bionic và thiết kế mới với mặt lưng kính nhám.',
  rating: 4.8,
  reviewCount: 189,
  sold: 980,
  inStock: 75,
  isNew: true,
  isBestSeller: false,
  createdAt: '2024-01-10'
},
{
  id: 'phone-3',
  name: 'Samsung Galaxy S24 Ultra 256GB',
  price: 31990000,
  originalPrice: 33990000,
  image: 'https://picsum.photos/400/400?random=3',
  images: [
  'https://picsum.photos/400/400?random=3',
  'https://picsum.photos/400/400?random=105',
  'https://picsum.photos/400/400?random=106'],

  category: 'phone',
  brand: 'Samsung',
  specs: {
    cpu: 'Snapdragon 8 Gen 3',
    ram: '12GB',
    storage: '256GB',
    screen: '6.8" Dynamic AMOLED 2X',
    battery: '5000 mAh',
    os: 'Android 14'
  },
  description:
  'Galaxy S24 Ultra với Galaxy AI, camera 200MP, S Pen tích hợp và khung Titan bền bỉ.',
  rating: 4.8,
  reviewCount: 312,
  sold: 1250,
  inStock: 45,
  isNew: true,
  isBestSeller: true,
  createdAt: '2024-01-20'
},
{
  id: 'phone-4',
  name: 'Samsung Galaxy A55 5G 128GB',
  price: 9990000,
  originalPrice: 10990000,
  image: 'https://picsum.photos/400/400?random=4',
  images: [
  'https://picsum.photos/400/400?random=4',
  'https://picsum.photos/400/400?random=107',
  'https://picsum.photos/400/400?random=108'],

  category: 'phone',
  brand: 'Samsung',
  specs: {
    cpu: 'Exynos 1480',
    ram: '8GB',
    storage: '128GB',
    screen: '6.6" Super AMOLED',
    battery: '5000 mAh',
    os: 'Android 14'
  },
  description:
  'Galaxy A55 5G với thiết kế cao cấp, màn hình Super AMOLED 120Hz và camera 50MP.',
  rating: 4.5,
  reviewCount: 145,
  sold: 650,
  inStock: 100,
  isNew: false,
  isBestSeller: true,
  createdAt: '2024-02-01'
},
{
  id: 'phone-5',
  name: 'Xiaomi 14 Ultra 512GB',
  price: 29990000,
  originalPrice: 31990000,
  image: 'https://picsum.photos/400/400?random=5',
  images: [
  'https://picsum.photos/400/400?random=5',
  'https://picsum.photos/400/400?random=109',
  'https://picsum.photos/400/400?random=110'],

  category: 'phone',
  brand: 'Xiaomi',
  specs: {
    cpu: 'Snapdragon 8 Gen 3',
    ram: '16GB',
    storage: '512GB',
    screen: '6.73" LTPO AMOLED',
    battery: '5000 mAh',
    os: 'Android 14'
  },
  description:
  'Xiaomi 14 Ultra với camera Leica chuyên nghiệp, chip Snapdragon 8 Gen 3 và sạc nhanh 90W.',
  rating: 4.7,
  reviewCount: 98,
  sold: 320,
  inStock: 30,
  isNew: true,
  isBestSeller: false,
  createdAt: '2024-02-10'
},
{
  id: 'phone-6',
  name: 'OPPO Find X7 Ultra 256GB',
  price: 24990000,
  originalPrice: 26990000,
  image: 'https://picsum.photos/400/400?random=6',
  images: [
  'https://picsum.photos/400/400?random=6',
  'https://picsum.photos/400/400?random=111',
  'https://picsum.photos/400/400?random=112'],

  category: 'phone',
  brand: 'OPPO',
  specs: {
    cpu: 'Snapdragon 8 Gen 3',
    ram: '16GB',
    storage: '256GB',
    screen: '6.82" LTPO AMOLED',
    battery: '5000 mAh',
    os: 'Android 14'
  },
  description:
  'OPPO Find X7 Ultra với camera Hasselblad, màn hình 2K 120Hz và sạc siêu nhanh 100W.',
  rating: 4.6,
  reviewCount: 76,
  sold: 180,
  inStock: 25,
  isNew: true,
  isBestSeller: false,
  createdAt: '2024-02-15'
},
{
  id: 'phone-7',
  name: 'Realme GT5 Pro 256GB',
  price: 15990000,
  originalPrice: 17490000,
  image: 'https://picsum.photos/400/400?random=7',
  images: [
  'https://picsum.photos/400/400?random=7',
  'https://picsum.photos/400/400?random=113',
  'https://picsum.photos/400/400?random=114'],

  category: 'phone',
  brand: 'Realme',
  specs: {
    cpu: 'Snapdragon 8 Gen 3',
    ram: '12GB',
    storage: '256GB',
    screen: '6.78" AMOLED',
    battery: '5400 mAh',
    os: 'Android 14'
  },
  description:
  'Realme GT5 Pro với hiệu năng flagship, camera 50MP OIS và sạc nhanh 100W.',
  rating: 4.5,
  reviewCount: 54,
  sold: 210,
  inStock: 40,
  isNew: false,
  isBestSeller: false,
  createdAt: '2024-01-25'
},
{
  id: 'phone-8',
  name: 'Vivo X100 Pro 256GB',
  price: 22990000,
  originalPrice: 24990000,
  image: 'https://picsum.photos/400/400?random=8',
  images: [
  'https://picsum.photos/400/400?random=8',
  'https://picsum.photos/400/400?random=115',
  'https://picsum.photos/400/400?random=116'],

  category: 'phone',
  brand: 'Vivo',
  specs: {
    cpu: 'Dimensity 9300',
    ram: '12GB',
    storage: '256GB',
    screen: '6.78" LTPO AMOLED',
    battery: '5400 mAh',
    os: 'Android 14'
  },
  description:
  'Vivo X100 Pro với camera ZEISS chuyên nghiệp, chip Dimensity 9300 mạnh mẽ.',
  rating: 4.6,
  reviewCount: 67,
  sold: 290,
  inStock: 35,
  isNew: true,
  isBestSeller: false,
  createdAt: '2024-02-05'
},
// Laptops
{
  id: 'laptop-1',
  name: 'MacBook Pro 14" M3 Pro 512GB',
  price: 52990000,
  originalPrice: 56990000,
  image: 'https://picsum.photos/400/400?random=9',
  images: [
  'https://picsum.photos/400/400?random=9',
  'https://picsum.photos/400/400?random=117',
  'https://picsum.photos/400/400?random=118'],

  category: 'laptop',
  brand: 'Apple',
  specs: {
    cpu: 'Apple M3 Pro',
    ram: '18GB',
    storage: '512GB SSD',
    screen: '14.2" Liquid Retina XDR',
    battery: '17 giờ',
    os: 'macOS Sonoma'
  },
  description:
  'MacBook Pro 14 inch với chip M3 Pro siêu mạnh, màn hình XDR tuyệt đẹp và thời lượng pin cả ngày.',
  rating: 4.9,
  reviewCount: 178,
  sold: 420,
  inStock: 20,
  isNew: true,
  isBestSeller: true,
  createdAt: '2024-01-18'
},
{
  id: 'laptop-2',
  name: 'MacBook Air 13" M2 256GB',
  price: 28990000,
  originalPrice: 31990000,
  image: 'https://picsum.photos/400/400?random=10',
  images: [
  'https://picsum.photos/400/400?random=10',
  'https://picsum.photos/400/400?random=119',
  'https://picsum.photos/400/400?random=120'],

  category: 'laptop',
  brand: 'Apple',
  specs: {
    cpu: 'Apple M2',
    ram: '8GB',
    storage: '256GB SSD',
    screen: '13.6" Liquid Retina',
    battery: '18 giờ',
    os: 'macOS Sonoma'
  },
  description:
  'MacBook Air M2 siêu mỏng nhẹ, thiết kế mới với notch, hiệu năng vượt trội cho công việc hàng ngày.',
  rating: 4.8,
  reviewCount: 234,
  sold: 780,
  inStock: 55,
  isNew: false,
  isBestSeller: true,
  createdAt: '2023-12-20'
},
{
  id: 'laptop-3',
  name: 'Dell XPS 15 9530 i7 32GB',
  price: 45990000,
  originalPrice: 49990000,
  image: 'https://picsum.photos/400/400?random=11',
  images: [
  'https://picsum.photos/400/400?random=11',
  'https://picsum.photos/400/400?random=121',
  'https://picsum.photos/400/400?random=122'],

  category: 'laptop',
  brand: 'Dell',
  specs: {
    cpu: 'Intel Core i7-13700H',
    ram: '32GB DDR5',
    storage: '1TB SSD',
    screen: '15.6" OLED 3.5K',
    battery: '13 giờ',
    os: 'Windows 11 Pro'
  },
  description:
  'Dell XPS 15 với màn hình OLED 3.5K tuyệt đẹp, hiệu năng mạnh mẽ cho sáng tạo nội dung.',
  rating: 4.7,
  reviewCount: 89,
  sold: 156,
  inStock: 15,
  isNew: true,
  isBestSeller: false,
  createdAt: '2024-01-08'
},
{
  id: 'laptop-4',
  name: 'HP Pavilion 15 i5 16GB',
  price: 18990000,
  originalPrice: 20990000,
  image: 'https://picsum.photos/400/400?random=12',
  images: [
  'https://picsum.photos/400/400?random=12',
  'https://picsum.photos/400/400?random=123',
  'https://picsum.photos/400/400?random=124'],

  category: 'laptop',
  brand: 'HP',
  specs: {
    cpu: 'Intel Core i5-1335U',
    ram: '16GB DDR4',
    storage: '512GB SSD',
    screen: '15.6" FHD IPS',
    battery: '8 giờ',
    os: 'Windows 11 Home'
  },
  description:
  'HP Pavilion 15 phù hợp cho học tập và làm việc với cấu hình cân bằng và giá tốt.',
  rating: 4.4,
  reviewCount: 156,
  sold: 520,
  inStock: 80,
  isNew: false,
  isBestSeller: true,
  createdAt: '2023-11-15'
},
{
  id: 'laptop-5',
  name: 'Lenovo ThinkPad X1 Carbon Gen 11',
  price: 42990000,
  originalPrice: 46990000,
  image: 'https://picsum.photos/400/400?random=13',
  images: [
  'https://picsum.photos/400/400?random=13',
  'https://picsum.photos/400/400?random=125',
  'https://picsum.photos/400/400?random=126'],

  category: 'laptop',
  brand: 'Lenovo',
  specs: {
    cpu: 'Intel Core i7-1365U',
    ram: '16GB LPDDR5',
    storage: '512GB SSD',
    screen: '14" 2.8K OLED',
    battery: '15 giờ',
    os: 'Windows 11 Pro'
  },
  description:
  'ThinkPad X1 Carbon siêu nhẹ chỉ 1.12kg, bàn phím huyền thoại, bảo mật doanh nghiệp.',
  rating: 4.8,
  reviewCount: 67,
  sold: 89,
  inStock: 12,
  isNew: true,
  isBestSeller: false,
  createdAt: '2024-02-01'
},
{
  id: 'laptop-6',
  name: 'ASUS ROG Strix G16 RTX 4060',
  price: 35990000,
  originalPrice: 38990000,
  image: 'https://picsum.photos/400/400?random=14',
  images: [
  'https://picsum.photos/400/400?random=14',
  'https://picsum.photos/400/400?random=127',
  'https://picsum.photos/400/400?random=128'],

  category: 'laptop',
  brand: 'ASUS',
  specs: {
    cpu: 'Intel Core i7-13650HX',
    ram: '16GB DDR5',
    storage: '512GB SSD',
    screen: '16" FHD 165Hz',
    battery: '4 giờ gaming',
    os: 'Windows 11 Home'
  },
  description:
  'ASUS ROG Strix G16 gaming laptop với RTX 4060, màn hình 165Hz mượt mà cho game thủ.',
  rating: 4.6,
  reviewCount: 123,
  sold: 340,
  inStock: 25,
  isNew: true,
  isBestSeller: true,
  createdAt: '2024-01-22'
},
{
  id: 'laptop-7',
  name: 'Acer Nitro 5 RTX 4050',
  price: 24990000,
  originalPrice: 27990000,
  image: 'https://picsum.photos/400/400?random=15',
  images: [
  'https://picsum.photos/400/400?random=15',
  'https://picsum.photos/400/400?random=129',
  'https://picsum.photos/400/400?random=130'],

  category: 'laptop',
  brand: 'Acer',
  specs: {
    cpu: 'Intel Core i5-13500H',
    ram: '16GB DDR5',
    storage: '512GB SSD',
    screen: '15.6" FHD 144Hz',
    battery: '5 giờ',
    os: 'Windows 11 Home'
  },
  description:
  'Acer Nitro 5 gaming laptop giá tốt với RTX 4050, tản nhiệt hiệu quả.',
  rating: 4.4,
  reviewCount: 198,
  sold: 450,
  inStock: 60,
  isNew: false,
  isBestSeller: true,
  createdAt: '2023-12-10'
},
{
  id: 'laptop-8',
  name: 'MSI Modern 14 i5 16GB',
  price: 16990000,
  originalPrice: 18490000,
  image: 'https://picsum.photos/400/400?random=16',
  images: [
  'https://picsum.photos/400/400?random=16',
  'https://picsum.photos/400/400?random=131',
  'https://picsum.photos/400/400?random=132'],

  category: 'laptop',
  brand: 'MSI',
  specs: {
    cpu: 'Intel Core i5-1335U',
    ram: '16GB DDR4',
    storage: '512GB SSD',
    screen: '14" FHD IPS',
    battery: '10 giờ',
    os: 'Windows 11 Home'
  },
  description:
  'MSI Modern 14 laptop văn phòng mỏng nhẹ, thời lượng pin tốt cho người đi làm.',
  rating: 4.3,
  reviewCount: 87,
  sold: 230,
  inStock: 45,
  isNew: false,
  isBestSeller: false,
  createdAt: '2023-11-20'
}];


export const categories: Category[] = [
{
  id: 'cat-1',
  name: 'Điện thoại',
  slug: 'phone',
  icon: 'Smartphone',
  productCount: 8
},
{
  id: 'cat-2',
  name: 'Laptop',
  slug: 'laptop',
  icon: 'Laptop',
  productCount: 8
}];


export const brands = [
{ name: 'Apple', logo: 'https://picsum.photos/100/40?random=201' },
{ name: 'Samsung', logo: 'https://picsum.photos/100/40?random=202' },
{ name: 'Dell', logo: 'https://picsum.photos/100/40?random=203' },
{ name: 'HP', logo: 'https://picsum.photos/100/40?random=204' },
{ name: 'Lenovo', logo: 'https://picsum.photos/100/40?random=205' },
{ name: 'Xiaomi', logo: 'https://picsum.photos/100/40?random=206' },
{ name: 'OPPO', logo: 'https://picsum.photos/100/40?random=207' }];


export const mockUsers: User[] = [
{
  id: 'user-1',
  name: 'Admin TechShop',
  email: 'admin@techshop.vn',
  phone: '0901234567',
  address: '123 Nguyễn Huệ, Q.1, TP.HCM',
  role: 'admin',
  isLocked: false,
  createdAt: '2023-01-01'
},
{
  id: 'user-2',
  name: 'Nguyễn Văn A',
  email: 'nguyenvana@gmail.com',
  phone: '0912345678',
  address: '456 Lê Lợi, Q.3, TP.HCM',
  role: 'user',
  isLocked: false,
  createdAt: '2024-01-15'
},
{
  id: 'user-3',
  name: 'Trần Thị B',
  email: 'tranthib@gmail.com',
  phone: '0923456789',
  address: '789 Trần Hưng Đạo, Q.5, TP.HCM',
  role: 'user',
  isLocked: false,
  createdAt: '2024-02-01'
},
{
  id: 'user-4',
  name: 'Lê Văn C',
  email: 'levanc@gmail.com',
  phone: '0934567890',
  address: '321 Hai Bà Trưng, Q.1, TP.HCM',
  role: 'user',
  isLocked: true,
  createdAt: '2024-01-20'
}];


export const mockOrders: Order[] = [
{
  id: 'ORD-001',
  userId: 'user-2',
  items: [
  { product: products[0], quantity: 1 },
  { product: products[9], quantity: 1 }],

  total: 87980000,
  status: 'completed',
  shippingInfo: {
    name: 'Nguyễn Văn A',
    phone: '0912345678',
    email: 'nguyenvana@gmail.com',
    address: '456 Lê Lợi, Q.3, TP.HCM'
  },
  paymentMethod: 'cod',
  createdAt: '2024-02-10'
},
{
  id: 'ORD-002',
  userId: 'user-3',
  items: [{ product: products[3], quantity: 2 }],
  total: 19980000,
  status: 'shipping',
  shippingInfo: {
    name: 'Trần Thị B',
    phone: '0923456789',
    email: 'tranthib@gmail.com',
    address: '789 Trần Hưng Đạo, Q.5, TP.HCM'
  },
  paymentMethod: 'cod',
  createdAt: '2024-02-15'
},
{
  id: 'ORD-003',
  userId: 'user-2',
  items: [{ product: products[11], quantity: 1 }],
  total: 18990000,
  status: 'pending',
  shippingInfo: {
    name: 'Nguyễn Văn A',
    phone: '0912345678',
    email: 'nguyenvana@gmail.com',
    address: '456 Lê Lợi, Q.3, TP.HCM'
  },
  paymentMethod: 'cod',
  createdAt: '2024-02-18'
},
{
  id: 'ORD-004',
  userId: 'user-3',
  items: [{ product: products[2], quantity: 1 }],
  total: 31990000,
  status: 'confirmed',
  shippingInfo: {
    name: 'Trần Thị B',
    phone: '0923456789',
    email: 'tranthib@gmail.com',
    address: '789 Trần Hưng Đạo, Q.5, TP.HCM'
  },
  paymentMethod: 'cod',
  createdAt: '2024-02-17'
},
{
  id: 'ORD-005',
  userId: 'user-4',
  items: [{ product: products[6], quantity: 1 }],
  total: 15990000,
  status: 'cancelled',
  shippingInfo: {
    name: 'Lê Văn C',
    phone: '0934567890',
    email: 'levanc@gmail.com',
    address: '321 Hai Bà Trưng, Q.1, TP.HCM'
  },
  paymentMethod: 'cod',
  createdAt: '2024-02-12'
}];


export const mockReviews: Review[] = [
{
  id: 'review-1',
  userId: 'user-2',
  userName: 'Nguyễn Văn A',
  productId: 'phone-1',
  rating: 5,
  comment:
  'Sản phẩm tuyệt vời, đóng gói cẩn thận, giao hàng nhanh. Rất hài lòng!',
  createdAt: '2024-02-12',
  isApproved: true
},
{
  id: 'review-2',
  userId: 'user-3',
  userName: 'Trần Thị B',
  productId: 'phone-1',
  rating: 4,
  comment: 'Máy đẹp, chạy mượt. Chỉ tiếc là giá hơi cao.',
  createdAt: '2024-02-14',
  isApproved: true
},
{
  id: 'review-3',
  userId: 'user-2',
  userName: 'Nguyễn Văn A',
  productId: 'laptop-1',
  rating: 5,
  comment: 'MacBook Pro M3 quá đỉnh! Làm video render cực nhanh.',
  createdAt: '2024-02-13',
  isApproved: true
},
{
  id: 'review-4',
  userId: 'user-4',
  userName: 'Lê Văn C',
  productId: 'phone-3',
  rating: 3,
  comment: 'Máy tốt nhưng hơi nóng khi chơi game.',
  createdAt: '2024-02-15',
  isApproved: false
}];


export const monthlyRevenue = [
{ month: 'T9', revenue: 450000000 },
{ month: 'T10', revenue: 520000000 },
{ month: 'T11', revenue: 680000000 },
{ month: 'T12', revenue: 890000000 },
{ month: 'T1', revenue: 750000000 },
{ month: 'T2', revenue: 620000000 }];