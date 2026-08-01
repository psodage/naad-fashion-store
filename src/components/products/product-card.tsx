"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Star, ShoppingBag, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { formatPrice, calculateDiscount, cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { toast } from "sonner";
import type { Product, ProductBadge } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const badgeStyles: Record<ProductBadge, string> = {
  new: "bg-[#111111] text-white",
  "best-seller": "bg-[#D4AF37] text-[#111111]",
  trending: "bg-[#111111] text-white",
  limited: "bg-red-600 text-white",
  sale: "bg-red-600 text-white",
};

const badgeLabels: Record<ProductBadge, string> = {
  new: "NEW",
  "best-seller": "BEST SELLER",
  trending: "TRENDING",
  limited: "LIMITED",
  sale: "SALE",
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addToCart = useCartStore((s) => s.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } =
    useWishlistStore();
  const isWishlisted = isInWishlist(product.id);
  const discount = calculateDiscount(product.mrp, product.salePrice);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
      toast("Removed from wishlist");
    } else {
      addToWishlist({
        productId: product.id,
        productName: product.name,
        productImage: product.images[0].url,
        productSlug: product.slug,
        price: product.salePrice,
        mrp: product.mrp,
        addedAt: new Date().toISOString(),
      });
      toast("Added to wishlist ❤️");
    }
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant = product.variants[0];
    if (!defaultVariant) return;
    addToCart({
      productId: product.id,
      productName: product.name,
      productImage: product.images[0].url,
      productSlug: product.slug,
      size: defaultVariant.size,
      color: defaultVariant.color,
      colorHex: defaultVariant.colorHex,
      quantity: 1,
      price: product.salePrice,
      mrp: product.mrp,
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
          {/* Image Container */}
          <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
            <Image
              src={product.images[0].url}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Badges */}
            {product.badges.length > 0 && (
              <div className="absolute top-3 left-3 flex flex-col gap-1">
                {product.badges.slice(0, 2).map((badge) => (
                  <span
                    key={badge}
                    className={cn(
                      "px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded",
                      badgeStyles[badge]
                    )}
                  >
                    {badgeLabels[badge]}
                  </span>
                ))}
              </div>
            )}

            {/* Discount Badge */}
            {discount > 0 && (
              <span className="absolute bottom-3 left-3 bg-red-600 text-white px-2 py-0.5 text-[10px] font-bold rounded">
                {discount}% OFF
              </span>
            )}

            {/* Wishlist Button */}
            <button
              onClick={handleWishlistToggle}
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:scale-110 transition-transform"
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart
                className={cn(
                  "w-4 h-4 transition-colors",
                  isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
                )}
              />
            </button>

            {/* Hover Actions */}
            <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <div className="flex gap-2">
                <button
                  onClick={handleQuickAdd}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-[#111111] text-white text-xs font-semibold py-2.5 rounded-lg hover:bg-black transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Quick Add
                </button>
                <Link
                  href={`/product/${product.slug}`}
                  className="w-10 flex items-center justify-center bg-white text-[#111111] rounded-lg border border-gray-200 hover:border-[#D4AF37] transition-colors"
                  aria-label="Quick view"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Eye className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-3 sm:p-4">
            <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">
              {product.category}
            </p>
            <h3 className="text-sm font-semibold text-[#111111] line-clamp-1 mb-1.5 group-hover:text-[#D4AF37] transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-3 h-3",
                      i < Math.floor(product.rating)
                        ? "fill-[#D4AF37] text-[#D4AF37]"
                        : "text-gray-200"
                    )}
                  />
                ))}
              </div>
              <span className="text-[10px] text-gray-400">({product.reviewCount})</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-[#111111]">
                {formatPrice(product.salePrice)}
              </span>
              {product.mrp > product.salePrice && (
                <span className="text-xs text-gray-400 line-through">
                  {formatPrice(product.mrp)}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="aspect-square bg-gray-100 skeleton" />
      <div className="p-4 space-y-2">
        <div className="h-3 w-16 bg-gray-100 rounded skeleton" />
        <div className="h-4 w-3/4 bg-gray-100 rounded skeleton" />
        <div className="h-3 w-24 bg-gray-100 rounded skeleton" />
        <div className="h-5 w-20 bg-gray-100 rounded skeleton" />
      </div>
    </div>
  );
}
