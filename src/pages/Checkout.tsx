import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trash2, Tag, CheckCircle, ShoppingBag, CreditCard } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { useCart } from '@/context/CartContext';
import { useUser } from '@/context/UserContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, removeItem, updateLicense, total, discountCode, discountAmount, applyDiscount, removeDiscount, clearCart } = useCart();
  const { addOrder } = useUser();
  const [couponInput, setCouponInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const handleApplyCoupon = () => {
    if (applyDiscount(couponInput)) {
      toast({
        title: 'Coupon applied!',
        description: `You saved $${discountAmount.toFixed(2)}`,
      });
      setCouponInput('');
    } else {
      toast({
        title: 'Invalid coupon',
        description: 'The coupon code you entered is not valid.',
        variant: 'destructive',
      });
    }
  };

  const handleCheckout = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Create order
    const order = {
      id: `order-${Date.now()}`,
      items,
      total,
      status: 'completed' as const,
      createdAt: new Date().toISOString(),
      licenseKeys: items.map((item) => ({
        productId: item.product.id,
        key: `${item.product.category.toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      })),
    };

    addOrder(order);
    clearCart();
    setIsProcessing(false);
    setOrderComplete(true);
  };

  if (orderComplete) {
    return (
      <Layout>
        <div className="container-narrow py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-md text-center"
          >
            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            
            <h1 className="mb-4 text-3xl font-bold">Order Complete!</h1>
            <p className="mb-8 text-muted-foreground">
              Your purchase was successful. Check your email for download links 
              and license keys, or visit your downloads page.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button asChild className="btn-primary">
                <Link to="/downloads">Go to Downloads</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/">Continue Shopping</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </Layout>
    );
  }

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container-narrow py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-md text-center"
          >
            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            
            <h1 className="mb-4 text-2xl font-bold">Your cart is empty</h1>
            <p className="mb-8 text-muted-foreground">
              Looks like you haven't added any products yet.
            </p>

            <Button asChild className="btn-primary">
              <Link to="/">Browse Products</Link>
            </Button>
          </motion.div>
        </div>
      </Layout>
    );
  }

  const subtotal = items.reduce((sum, item) => sum + item.license.price, 0);

  return (
    <Layout>
      <div className="container-wide py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue shopping
          </Link>
        </motion.div>

        <h1 className="mb-8 text-3xl font-bold">Checkout</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <div className="flex gap-4">
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold">{item.product.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {item.product.shortDescription}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="shrink-0 text-muted-foreground hover:text-destructive transition-colors"
                          aria-label={`Remove ${item.product.title}`}
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                        <select
                          value={item.license.type}
                          onChange={(e) => {
                            const license = item.product.licenses.find(
                              (l) => l.type === e.target.value
                            );
                            if (license) updateLicense(item.product.id, license);
                          }}
                          className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
                        >
                          {item.product.licenses.map((license) => (
                            <option key={license.type} value={license.type}>
                              {license.name}
                            </option>
                          ))}
                        </select>

                        <span className="text-lg font-semibold">
                          ${item.license.price}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl border border-border bg-card p-6">
              <h2 className="mb-6 text-lg font-semibold">Order Summary</h2>

              {/* Coupon */}
              <div className="mb-6">
                <label className="mb-2 block text-sm font-medium">
                  Coupon Code
                </label>
                {discountCode ? (
                  <div className="flex items-center justify-between rounded-lg border border-primary/20 bg-primary/5 p-3">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-primary" />
                      <span className="font-medium text-primary">{discountCode}</span>
                    </div>
                    <button
                      onClick={removeDiscount}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Input
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Enter code"
                    />
                    <Button variant="outline" onClick={handleApplyCoupon}>
                      Apply
                    </Button>
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                {discountAmount > 0 && (
                  <div className="flex justify-between text-sm text-primary">
                    <span>Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between border-t border-border pt-3">
                  <span className="font-semibold">Total</span>
                  <span className="text-2xl font-bold">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Button
                size="lg"
                className="btn-primary mt-6 w-full"
                onClick={handleCheckout}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="h-5 w-5 rounded-full border-2 border-primary-foreground border-t-transparent"
                    />
                    Processing...
                  </span>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-5 w-5" />
                    Complete Purchase
                  </>
                )}
              </Button>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Secure checkout powered by Stripe
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
