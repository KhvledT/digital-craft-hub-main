import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { CartItem, Product, License } from '@/types';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, license: License) => void;
  removeItem: (productId: string) => void;
  updateLicense: (productId: string, license: License) => void;
  clearCart: () => void;
  itemCount: number;
  total: number;
  discountCode: string;
  discountAmount: number;
  applyDiscount: (code: string) => boolean;
  removeDiscount: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const DISCOUNT_CODES: Record<string, number> = {
  'SAVE20': 0.2,
  'LAUNCH10': 0.1,
  'BUNDLE30': 0.3,
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [discountCode, setDiscountCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  const addItem = useCallback((product: Product, license: License) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], license };
        return updated;
      }
      return [...prev, { product, license, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateLicense = useCallback((productId: string, license: License) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, license } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setDiscountCode('');
    setDiscountPercent(0);
  }, []);

  const applyDiscount = useCallback((code: string) => {
    const upperCode = code.toUpperCase();
    if (DISCOUNT_CODES[upperCode]) {
      setDiscountCode(upperCode);
      setDiscountPercent(DISCOUNT_CODES[upperCode]);
      return true;
    }
    return false;
  }, []);

  const removeDiscount = useCallback(() => {
    setDiscountCode('');
    setDiscountPercent(0);
  }, []);

  const itemCount = items.length;

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + item.license.price, 0);
  }, [items]);

  const discountAmount = subtotal * discountPercent;
  const total = subtotal - discountAmount;

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateLicense,
      clearCart,
      itemCount,
      total,
      discountCode,
      discountAmount,
      applyDiscount,
      removeDiscount,
    }),
    [items, addItem, removeItem, updateLicense, clearCart, itemCount, total, discountCode, discountAmount, applyDiscount, removeDiscount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
