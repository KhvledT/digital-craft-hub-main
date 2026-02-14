import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ChevronLeft, ChevronRight, Maximize2, FileText, Music } from 'lucide-react';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';

interface ProductPreviewProps {
  product: Product;
}

export function ProductPreview({ product }: ProductPreviewProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.previewImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.previewImages.length - 1 : prev - 1
    );
  };

  if (product.previewType === 'audio' && product.previewUrl) {
    return (
      <div className="space-y-4">
        <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-muted to-muted/50">
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
              <Music className="h-12 w-12 text-primary" />
            </div>
            <p className="text-lg font-medium">{product.title}</p>
            <p className="text-sm text-muted-foreground">Audio Preview</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 rounded-xl bg-muted p-4">
          <Button
            size="icon"
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </Button>
          
          <div className="flex-1">
            <div className="h-2 rounded-full bg-border overflow-hidden">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: '0%' }}
                animate={{ width: isPlaying ? '100%' : '35%' }}
                transition={{ duration: isPlaying ? 30 : 0 }}
              />
            </div>
          </div>
          
          <span className="text-sm text-muted-foreground">0:35 / 2:45</span>
        </div>

        {product.previewUrl && (
          <audio
            src={product.previewUrl}
            autoPlay={false}
            className="hidden"
          />
        )}
      </div>
    );
  }

  if (product.previewType === 'pdf') {
    return (
      <div className="space-y-4">
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gradient-to-br from-muted to-muted/50 border border-border">
          <img
            src={product.previewImages[currentImageIndex]}
            alt={`${product.title} preview`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm">
            <div className="text-center">
              <div className="mb-4 flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-primary/10">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <p className="text-lg font-medium">PDF Preview</p>
              <p className="text-sm text-muted-foreground mb-4">Sample pages available</p>
              <Button variant="outline" size="sm">
                <Maximize2 className="mr-2 h-4 w-4" />
                View Sample
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (product.previewType === 'interactive') {
    return (
      <div className="space-y-4">
        <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted">
          <img
            src={product.previewImages[currentImageIndex]}
            alt={`${product.title} preview`}
            className="h-full w-full object-cover"
          />
          
          <div className="absolute bottom-4 left-4 right-4">
            <div className="glass-card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Interactive Demo</p>
                  <p className="text-xs text-muted-foreground">Try before you buy</p>
                </div>
                <Button size="sm">
                  <Play className="mr-2 h-4 w-4" />
                  Launch Demo
                </Button>
              </div>
            </div>
          </div>
        </div>

        {product.previewImages.length > 1 && (
          <div className="flex items-center justify-center gap-4">
            <Button variant="outline" size="icon" onClick={prevImage} aria-label="Previous image">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <div className="flex gap-2">
              {product.previewImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    idx === currentImageIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>
            
            <Button variant="outline" size="icon" onClick={nextImage} aria-label="Next image">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    );
  }

  // Default image gallery
  return (
    <div className="space-y-4">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageIndex}
            src={product.previewImages[currentImageIndex]}
            alt={`${product.title} preview ${currentImageIndex + 1}`}
            className="h-full w-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>

        {product.previewImages.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {product.previewImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {product.previewImages.map((image, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImageIndex(idx)}
              className={`relative shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                idx === currentImageIndex
                  ? 'border-primary ring-2 ring-primary/20'
                  : 'border-transparent hover:border-muted-foreground/30'
              }`}
            >
              <img
                src={image}
                alt={`Thumbnail ${idx + 1}`}
                className="h-16 w-24 object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
