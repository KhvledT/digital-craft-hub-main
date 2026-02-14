import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Package } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { CategoryFilter } from '@/components/products/CategoryFilter';
import { BundleBuilder } from '@/components/products/BundleBuilder';
import { products, getFeaturedProducts } from '@/data/products';
import { ProductCategory } from '@/types';
import { Button } from '@/components/ui/button';

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [showBundleBuilder, setShowBundleBuilder] = useState(false);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const featuredProducts = getFeaturedProducts();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
        <div className="container-wide relative py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Premium Digital Assets</span>
            </div>
            
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              Digital products for{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                modern creators
              </span>
            </h1>
            
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Templates, eBooks, audio packs, and more. Instant download, clear licensing, 
              and everything you need to level up your creative workflow.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="btn-primary">
                Browse Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setShowBundleBuilder(true)}
                className="btn-secondary"
              >
                <Package className="mr-2 h-5 w-5" />
                Build a Bundle
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="section-title mb-4">Featured Products</h2>
            <p className="section-subtitle">
              Handpicked digital assets trusted by thousands of creators
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.slice(0, 3).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <h2 className="section-title mb-2">All Products</h2>
              <p className="text-muted-foreground">
                {filteredProducts.length} products available
              </p>
            </div>
            <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Bundle Builder CTA */}
      <section className="py-16 md:py-24">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/5 p-8 md:p-12"
          >
            <div className="relative z-10 max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5">
                <Package className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">Save up to 25%</span>
              </div>
              
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                Build Your Own Bundle
              </h2>
              <p className="mb-6 text-lg text-muted-foreground">
                Combine multiple products and unlock exclusive bundle discounts. 
                The more you add, the more you save.
              </p>
              
              <Button
                size="lg"
                onClick={() => setShowBundleBuilder(true)}
                className="btn-primary"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Start Building
              </Button>
            </div>

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-20 -right-10 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Bundle Builder Modal */}
      {showBundleBuilder && (
        <BundleBuilder onClose={() => setShowBundleBuilder(false)} />
      )}
    </Layout>
  );
};

export default Index;
