import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Zap } from 'lucide-react';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  index?: number;
  viewMode?: 'grid' | 'list';
}

export function ProductCard({ product, index = 0, viewMode = 'grid' }: ProductCardProps) {
  const lowestPrice = Math.min(...product.licenses.map((l) => l.price));

  const categoryClass = {
    template: 'category-template',
    ebook: 'category-ebook',
    audio: 'category-audio',
    bundle: 'category-bundle',
  }[product.category];

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
      >
        <Link to={`/product/${product.slug}`} className="block">
          <article className="product-card group flex gap-6">
            <div className="relative w-48 shrink-0 aspect-[4/3] overflow-hidden bg-muted rounded-lg">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute left-3 top-3 flex items-center gap-2">
                <span className={`category-badge ${categoryClass}`}>
                  {product.category}
                </span>
                {product.bestseller && (
                  <span className="category-badge bg-primary/10 text-primary">
                    <Zap className="h-3 w-3" />
                    Bestseller
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1 p-5 flex flex-col justify-between">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span className="text-sm font-medium">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.reviewCount} reviews)
                  </span>
                </div>

                <h3 className="mb-2 text-xl font-semibold leading-tight group-hover:text-primary transition-colors">
                  {product.title}
                </h3>

                <p className="mb-4 text-sm text-muted-foreground">
                  {product.shortDescription}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-muted-foreground">From </span>
                  <span className="text-2xl font-bold">${lowestPrice}</span>
                </div>
                <span className="text-sm text-muted-foreground">{product.fileFormat}</span>
              </div>
            </div>
          </article>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link to={`/product/${product.slug}`} className="block">
        <article className="product-card group">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute left-3 top-3 flex items-center gap-2">
              <span className={`category-badge ${categoryClass}`}>
                {product.category}
              </span>
              {product.bestseller && (
                <span className="category-badge bg-primary/10 text-primary">
                  <Zap className="h-3 w-3" />
                  Bestseller
                </span>
              )}
            </div>
          </div>

          <div className="p-5">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="text-sm font-medium">{product.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>

            <h3 className="mb-2 text-lg font-semibold leading-tight group-hover:text-primary transition-colors">
              {product.title}
            </h3>

            <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
              {product.shortDescription}
            </p>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm text-muted-foreground">From </span>
                <span className="text-xl font-bold">${lowestPrice}</span>
              </div>
              <span className="text-sm text-muted-foreground">{product.fileFormat}</span>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
