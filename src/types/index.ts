export type ProductCategory = 'template' | 'ebook' | 'audio' | 'bundle';

export type LicenseType = 'personal' | 'commercial' | 'extended';

export interface License {
  type: LicenseType;
  name: string;
  description: string;
  price: number;
  features: string[];
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  category: ProductCategory;
  thumbnail: string;
  previewImages: string[];
  previewType: 'image' | 'video' | 'audio' | 'pdf' | 'interactive';
  previewUrl?: string;
  licenses: License[];
  features: string[];
  useCases: string[];
  fileSize: string;
  fileFormat: string;
  createdAt: string;
  updatedAt: string;
  featured: boolean;
  bestseller: boolean;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  product: Product;
  license: License;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
  licenseKeys: { productId: string; key: string }[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  orders: Order[];
  downloads: Download[];
}

export interface Download {
  id: string;
  productId: string;
  productTitle: string;
  licenseType: LicenseType;
  licenseKey: string;
  downloadUrl: string;
  purchasedAt: string;
  downloadCount: number;
  maxDownloads: number;
}

export interface BundleItem {
  product: Product;
  license: License;
}
