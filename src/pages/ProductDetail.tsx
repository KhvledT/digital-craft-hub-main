import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Download, Star, Eye, ShoppingCart, FileText, Clock, Package } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductPreview } from '@/components/products/ProductPreview';
import { LicenseSelector } from '@/components/products/LicenseSelector';
import { InteractiveDemo } from '@/components/products/InteractiveDemo';
import { getProductBySlug } from '@/data/products';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { toast } from '@/hooks/use-toast';
import { License } from '@/types';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem } = useCart();
  const product = getProductBySlug(slug || '');
  
  const [selectedLicense, setSelectedLicense] = useState<License>(
    product?.licenses.find((l) => l.type === 'commercial') || product?.licenses[0]!
  );
  const [showDemo, setShowDemo] = useState(false);

  if (!product) {
    return (
      <Layout>
        <div className="container-wide py-20 text-center">
          <h1 className="mb-4 text-2xl font-bold">Product not found</h1>
          <Link to="/" className="text-primary hover:underline">
            Return to store
          </Link>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    addItem(product, selectedLicense);
    toast({
      title: 'Added to cart',
      description: `${product.title} (${selectedLicense.name}) has been added to your cart.`,
    });
  };

  const categoryClass = {
    template: 'category-template',
    ebook: 'category-ebook',
    audio: 'category-audio',
    bundle: 'category-bundle',
  }[product.category];

  return (
    <Layout>
      <div className="container-wide py-8 md:py-12">
        {/* Breadcrumb */}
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
            Back to store
          </Link>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Column - Preview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ProductPreview product={product} />

            {product.previewType === 'interactive' && (
              <Button
                variant="outline"
                size="lg"
                className="mt-4 w-full"
                onClick={() => setShowDemo(true)}
              >
                <Eye className="mr-2 h-5 w-5" />
                Try Interactive Demo
              </Button>
            )}
          </motion.div>

          {/* Right Column - Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Header */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className={`category-badge ${categoryClass}`}>
                  {product.category}
                </span>
                {product.bestseller && (
                  <span className="category-badge bg-primary/10 text-primary">
                    Bestseller
                  </span>
                )}
              </div>

              <h1 className="mb-4 text-3xl font-bold md:text-4xl">{product.title}</h1>

              <div className="mb-4 flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <span className="font-semibold">{product.rating}</span>
                </div>
                <span className="text-muted-foreground">
                  {product.reviewCount} reviews
                </span>
              </div>

              <p className="text-lg text-muted-foreground">{product.description}</p>
            </div>

            {/* License Selector */}
            <div>
              <h3 className="mb-4 text-lg font-semibold">Select License</h3>
              <LicenseSelector
                licenses={product.licenses}
                selectedLicense={selectedLicense}
                onSelect={setSelectedLicense}
              />
            </div>

            {/* CTA */}
            <div className="rounded-xl border border-border bg-muted/50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-muted-foreground">Total</span>
                <span className="text-3xl font-bold">${selectedLicense.price}</span>
              </div>
              
              <Button
                size="lg"
                className="btn-primary w-full"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>

              <div className="mt-4 flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Download className="h-4 w-4" />
                  Instant download
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  Lifetime access
                </span>
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="mb-4 text-lg font-semibold">What's Included</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {product.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* File Info */}
            <div className="rounded-xl border border-border p-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Format</p>
                    <p className="font-medium">{product.fileFormat}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Size</p>
                    <p className="font-medium">{product.fileSize}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Updated</p>
                    <p className="font-medium">{product.updatedAt}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Use Cases */}
            <div>
              <h3 className="mb-4 text-lg font-semibold">Perfect For</h3>
              <div className="flex flex-wrap gap-2">
                {product.useCases.map((useCase, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-border bg-muted px-4 py-2 text-sm"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Demo Modal */}
      <InteractiveDemo
        product={product}
        isOpen={showDemo}
        onClose={() => setShowDemo(false)}
      />
    </Layout>
  );
}
