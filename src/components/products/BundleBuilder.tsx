import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Package, Sparkles } from 'lucide-react';
import { Product, License, BundleItem } from '@/types';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';

interface BundleBuilderProps {
  onClose: () => void;
}

export function BundleBuilder({ onClose }: BundleBuilderProps) {
  const { addItem } = useCart();
  const [selectedItems, setSelectedItems] = useState<BundleItem[]>([]);
  
  const availableProducts = products.filter(
    (p) => p.category !== 'bundle' && !selectedItems.find((item) => item.product.id === p.id)
  );

  const addProduct = (product: Product) => {
    const defaultLicense = product.licenses.find((l) => l.type === 'commercial') || product.licenses[0];
    setSelectedItems([...selectedItems, { product, license: defaultLicense }]);
  };

  const removeProduct = (productId: string) => {
    setSelectedItems(selectedItems.filter((item) => item.product.id !== productId));
  };

  const updateLicense = (productId: string, license: License) => {
    setSelectedItems(
      selectedItems.map((item) =>
        item.product.id === productId ? { ...item, license } : item
      )
    );
  };

  const { subtotal, discount, total } = useMemo(() => {
    const subtotal = selectedItems.reduce((sum, item) => sum + item.license.price, 0);
    const discountPercent = selectedItems.length >= 5 ? 0.25 : selectedItems.length >= 3 ? 0.15 : selectedItems.length >= 2 ? 0.1 : 0;
    const discount = subtotal * discountPercent;
    const total = subtotal - discount;
    return { subtotal, discount, total, discountPercent };
  }, [selectedItems]);

  const addBundleToCart = () => {
    selectedItems.forEach((item) => {
      addItem(item.product, item.license);
    });
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Package className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Bundle Builder</h2>
              <p className="text-sm text-muted-foreground">Select products to create your custom bundle</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close bundle builder">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border max-h-[60vh] overflow-hidden">
          {/* Available Products */}
          <div className="p-6 overflow-y-auto">
            <h3 className="mb-4 font-semibold">Available Products</h3>
            <div className="space-y-3">
              {availableProducts.map((product) => (
                <motion.button
                  key={product.id}
                  onClick={() => addProduct(product)}
                  className="w-full flex items-center gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:border-primary/30 hover:bg-muted/50"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{product.title}</p>
                    <p className="text-sm text-muted-foreground">
                      From ${Math.min(...product.licenses.map((l) => l.price))}
                    </p>
                  </div>
                  <Plus className="h-5 w-5 text-muted-foreground" />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Selected Products */}
          <div className="p-6 overflow-y-auto">
            <h3 className="mb-4 font-semibold">Your Bundle ({selectedItems.length})</h3>
            
            <AnimatePresence mode="popLayout">
              {selectedItems.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <Package className="mb-4 h-12 w-12 text-muted-foreground/50" />
                  <p className="text-muted-foreground">Select products to build your bundle</p>
                  <p className="text-sm text-muted-foreground mt-1">Add 2+ products to unlock discounts!</p>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  {selectedItems.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="rounded-lg border border-border p-3"
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={item.product.thumbnail}
                          alt={item.product.title}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-medium truncate">{item.product.title}</p>
                            <button
                              onClick={() => removeProduct(item.product.id)}
                              className="shrink-0 text-muted-foreground hover:text-destructive transition-colors"
                              aria-label={`Remove ${item.product.title}`}
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <select
                            value={item.license.type}
                            onChange={(e) => {
                              const license = item.product.licenses.find(
                                (l) => l.type === e.target.value
                              );
                              if (license) updateLicense(item.product.id, license);
                            }}
                            className="mt-2 w-full rounded-md border border-border bg-background px-2 py-1 text-sm"
                          >
                            {item.product.licenses.map((license) => (
                              <option key={license.type} value={license.type}>
                                {license.name} - ${license.price}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Summary */}
        <div className="border-t border-border p-6">
          {selectedItems.length >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 flex items-center gap-2 rounded-lg bg-primary/10 p-3 text-primary"
            >
              <Sparkles className="h-5 w-5" />
              <span className="text-sm font-medium">
                Bundle discount applied! You save ${discount.toFixed(2)}
              </span>
            </motion.div>
          )}
          
          <div className="flex items-center justify-between">
            <div>
              {selectedItems.length >= 2 && (
                <p className="text-sm text-muted-foreground line-through">${subtotal.toFixed(2)}</p>
              )}
              <p className="text-2xl font-bold">${total.toFixed(2)}</p>
            </div>
            <Button
              onClick={addBundleToCart}
              disabled={selectedItems.length === 0}
              size="lg"
              className="btn-primary"
            >
              Add Bundle to Cart
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
