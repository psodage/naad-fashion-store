export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  colorHex: string;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  category: string;
  categorySlug: string;
  images: ProductImage[];
  variants: ProductVariant[];
  mrp: number;
  salePrice: number;
  rating: number;
  reviewCount: number;
  badges: ProductBadge[];
  tags: string[];
  specifications: Record<string, string>;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ProductBadge =
  | "new"
  | "best-seller"
  | "trending"
  | "limited"
  | "sale";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}
