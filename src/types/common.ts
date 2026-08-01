export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  isVerifiedPurchase: boolean;
  createdAt: string;
  images?: string[];
}

export interface CartItem {
  productId: string;
  productName: string;
  productImage: string;
  productSlug: string;
  size: string;
  color: string;
  colorHex: string;
  quantity: number;
  price: number;
  mrp: number;
}

export interface WishlistItem {
  productId: string;
  productName: string;
  productImage: string;
  productSlug: string;
  price: number;
  mrp: number;
  addedAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  isActive: boolean;
  expiresAt: string;
}

export interface SearchResult {
  products: import("./product").Product[];
  categories: import("./product").Category[];
  totalResults: number;
}

export interface PaginationInfo {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  ratings: number[];
  sortBy: SortOption;
}

export type SortOption =
  | "featured"
  | "newest"
  | "price-low-high"
  | "price-high-low"
  | "best-rated"
  | "biggest-discount";
