import { useCallback, useState, createContext, useContext, ReactNode } from 'react';
import { CartItem, Product } from '../types';
import { toast } from 'sonner';
interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}
const CartContext = createContext<CartContextType | undefined>(undefined);
export function CartProvider({ children }: {children: ReactNode;}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    setItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id);
      if (existingItem) {
        toast.success(`Đã cập nhật số lượng ${product.name} trong giỏ hàng`);
        return prev.map((item) =>
        item.product.id === product.id ?
        {
          ...item,
          quantity: item.quantity + quantity
        } :
        item
        );
      }
      toast.success(`Đã thêm ${product.name} vào giỏ hàng`);
      return [
      ...prev,
      {
        product,
        quantity
      }];

    });
  }, []);
  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => {
      const item = prev.find((i) => i.product.id === productId);
      if (item) {
        toast.info(`Đã xóa ${item.product.name} khỏi giỏ hàng`);
      }
      return prev.filter((item) => item.product.id !== productId);
    });
  }, []);
  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId);
        return;
      }
      setItems((prev) =>
      prev.map((item) =>
      item.product.id === productId ?
      {
        ...item,
        quantity
      } :
      item
      )
      );
    },
    [removeFromCart]
  );
  const clearCart = useCallback(() => {
    setItems([]);
  }, []);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice
      }}>

      {children}
    </CartContext.Provider>);

}
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}