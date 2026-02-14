import { motion } from 'framer-motion';
import { FileCode, BookOpen, Music, Package } from 'lucide-react';
import { ProductCategory } from '@/types';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selected: ProductCategory | 'all';
  onSelect: (category: ProductCategory | 'all') => void;
}

const categories = [
  { id: 'all', label: 'All Products', icon: Package },
  { id: 'template', label: 'Templates', icon: FileCode },
  { id: 'ebook', label: 'eBooks', icon: BookOpen },
  { id: 'audio', label: 'Audio', icon: Music },
  { id: 'bundle', label: 'Bundles', icon: Package },
] as const;

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selected === category.id;

        return (
          <motion.button
            key={category.id}
            onClick={() => onSelect(category.id as ProductCategory | 'all')}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all',
              isSelected
                ? 'bg-primary text-primary-foreground shadow-glow'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            )}
            whileTap={{ scale: 0.95 }}
            role="tab"
            aria-selected={isSelected}
          >
            <Icon className="h-4 w-4" />
            {category.label}
          </motion.button>
        );
      })}
    </div>
  );
}
