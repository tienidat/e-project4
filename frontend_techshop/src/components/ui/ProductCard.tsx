import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCartIcon } from 'lucide-react';
import { Product, formatPrice } from '../../types';
import { StarRating } from './StarRating';
import { useCart } from '../../context/CartContext';
interface ProductCardProps {
  product: Product;
  index?: number;
}
export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();
  const discountPercent = product.originalPrice ?
  Math.round((1 - product.price / product.originalPrice) * 100) :
  0;
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.3,
        delay: index * 0.05
      }}>

      <Link
        to={`/product/${product.id}`}
        className="group block bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-100">

        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />


          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew &&
            <span className="px-2 py-1 text-xs font-semibold bg-blue-600 text-white rounded">
                Mới
              </span>
            }
            {product.isBestSeller &&
            <span className="px-2 py-1 text-xs font-semibold bg-orange-500 text-white rounded">
                Bán chạy
              </span>
            }
            {discountPercent > 0 &&
            <span className="px-2 py-1 text-xs font-semibold bg-red-500 text-white rounded">
                -{discountPercent}%
              </span>
            }
          </div>

          {/* Add to Cart Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button
              onClick={handleAddToCart}
              className="px-4 py-2 bg-white text-gray-900 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
              aria-label={`Thêm ${product.name} vào giỏ hàng`}>

              <ShoppingCartIcon className="w-4 h-4" />
              Thêm vào giỏ
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Brand */}
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
            {product.brand}
          </p>

          {/* Name */}
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 min-h-[2.5rem] mb-2">
            {product.name}
          </h3>

          {/* Rating & Sold */}
          <div className="flex items-center gap-2 mb-2">
            <StarRating rating={product.rating} size="sm" />
            <span className="text-xs text-gray-500">
              Đã bán {product.sold.toLocaleString('vi-VN')}
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-red-600">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice &&
            <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            }
          </div>
        </div>
      </Link>
    </motion.div>);

}