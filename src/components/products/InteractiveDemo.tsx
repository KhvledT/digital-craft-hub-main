import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Lock, Eye } from 'lucide-react';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';

interface InteractiveDemoProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function InteractiveDemo({ product, isOpen, onClose }: InteractiveDemoProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'features'>('preview');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Eye className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{product.title}</h3>
                <p className="text-xs text-muted-foreground">Interactive Demo - Read Only</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 rounded-lg bg-muted p-1">
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
                    activeTab === 'preview' ? 'bg-background shadow-sm' : 'text-muted-foreground'
                  }`}
                >
                  Live Preview
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
                    activeTab === 'features' ? 'bg-background shadow-sm' : 'text-muted-foreground'
                  }`}
                >
                  Features
                </button>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close demo">
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="relative h-[70vh] overflow-hidden">
            {activeTab === 'preview' ? (
              <div className="relative h-full">
                {/* Mock interactive preview */}
                <div className="h-full bg-gradient-to-br from-muted via-background to-muted p-8">
                  <div className="mx-auto max-w-4xl">
                    <div className="mb-6 rounded-xl border border-border bg-card p-6 shadow-lg">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-muted animate-pulse" />
                          <div>
                            <div className="h-4 w-24 rounded bg-muted animate-pulse" />
                            <div className="mt-1 h-3 w-16 rounded bg-muted animate-pulse" />
                          </div>
                        </div>
                        <div className="h-8 w-20 rounded-lg bg-primary/20 animate-pulse" />
                      </div>
                      <div className="space-y-3">
                        <div className="h-4 w-full rounded bg-muted animate-pulse" />
                        <div className="h-4 w-3/4 rounded bg-muted animate-pulse" />
                        <div className="h-4 w-1/2 rounded bg-muted animate-pulse" />
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="rounded-xl border border-border bg-card p-4 shadow-sm">
                          <div className="mb-3 aspect-video rounded-lg bg-muted animate-pulse" />
                          <div className="h-4 w-3/4 rounded bg-muted animate-pulse" />
                          <div className="mt-2 h-3 w-1/2 rounded bg-muted animate-pulse" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Watermark overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="flex flex-col items-center gap-4 rounded-2xl bg-background/95 backdrop-blur-sm p-8 shadow-2xl pointer-events-auto">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <Lock className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-center">
                      <h4 className="text-lg font-semibold">Demo Mode</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        This is a read-only preview of the product
                      </p>
                      <Button className="btn-primary">
                        <Play className="mr-2 h-4 w-4" />
                        Purchase Full Access
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full overflow-y-auto p-6">
                <div className="mx-auto max-w-2xl space-y-6">
                  <h4 className="text-xl font-semibold">What's Included</h4>
                  
                  <div className="grid gap-4 sm:grid-cols-2">
                    {product.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex items-center gap-3 rounded-lg border border-border p-4"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <span className="text-sm font-semibold text-primary">{idx + 1}</span>
                        </div>
                        <span className="font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-border bg-muted/50 p-6">
                    <h5 className="mb-3 font-semibold">Perfect For</h5>
                    <div className="flex flex-wrap gap-2">
                      {product.useCases.map((useCase, idx) => (
                        <span
                          key={idx}
                          className="rounded-full bg-background px-3 py-1 text-sm"
                        >
                          {useCase}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
