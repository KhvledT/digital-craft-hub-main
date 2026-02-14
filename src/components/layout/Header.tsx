import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, User, Package, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';

export function Header() {
  const { itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container-wide">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight">Digishop</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link 
                to="/store" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Store
              </Link>
              <Link 
                to="/downloads" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Downloads
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/checkout" className="relative">
              <Button variant="ghost" size="icon" className="relative" aria-label="Shopping cart">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </Button>
            </Link>

            <Link to="/account" className="hidden md:block">
              <Button variant="ghost" size="icon" aria-label="Account">
                <User className="h-5 w-5" />
              </Button>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-border py-4"
          >
            <nav className="flex flex-col gap-4">
              <Link 
                to="/store" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Store
              </Link>
              <Link 
                to="/downloads" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Downloads
              </Link>
              <Link 
                to="/account" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Account
              </Link>
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  );
}
