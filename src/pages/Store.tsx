import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Package, Grid, List } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { CategoryFilter } from '@/components/products/CategoryFilter';
import { BundleBuilder } from '@/components/products/BundleBuilder';
import { products } from '@/data/products';
import { ProductCategory } from '@/types';
import { Button } from '@/components/ui/button';

const Store = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [showBundleBuilder, setShowBundleBuilder] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <Layout>
      {/* Store Header */}
      <section className="border-b border-border bg-muted/30">
        <div className="container-wide py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
              <Package className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Digital Products Store</span>
            </div>
            
            <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
              Browse Our{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Product Collection
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl">
              Discover premium templates, eBooks, audio packs, and bundles. 
              Everything you need to elevate your creative projects.
            </p>
          </motion.div>

          {/* Filters and View Controls */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex items-center gap-4">
              <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
              <span className="text-sm text-muted-foreground">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowBundleBuilder(true)}
                className="btn-secondary"
              >
                <Package className="mr-2 h-4 w-4" />
                Build Bundle
              </Button>
              <div className="flex items-center gap-1 rounded-lg border border-border bg-background p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  aria-label="Grid view"
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition-colors ${
                    viewMode === 'list'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="container-wide">
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >
              <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <Package className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="mb-4 text-2xl font-semibold">No products found</h2>
              <p className="text-muted-foreground mb-6">
                Try selecting a different category or clear your filters.
              </p>
              <Button
                variant="outline"
                onClick={() => setSelectedCategory('all')}
              >
                View All Products
              </Button>
            </motion.div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  : 'flex flex-col gap-6'
              }
            >
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} viewMode={viewMode} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bundle Builder CTA */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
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
                <Package className="mr-2 h-5 w-5" />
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

export default Store;

