"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star, ChevronRight, Minus, Plus, Truck, RotateCcw, ShieldCheck, CreditCard } from "lucide-react";
import { motion } from "framer-motion";
import StoreLayout from "@/components/layout/store-layout";
import { ProductCard } from "@/components/products/product-card";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { formatPrice, calculateDiscount, cn } from "@/lib/utils";
import { toast } from "sonner";
import type { Product } from "@/types";

interface ProductPageClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductPageClient({ product, relatedProducts }: ProductPageClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>(product.variants[0]?.color || "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "specifications" | "shipping">("description");

  const addToCart = useCartStore((s) => s.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(product.id);
  const discount = calculateDiscount(product.mrp, product.salePrice);

  const availableSizes = [...new Set(product.variants.filter((v) => v.color === selectedColor).map((v) => v.size))];
  const availableColors = [...new Set(product.variants.map((v) => v.color))];
  const colorHexMap = Object.fromEntries(product.variants.map((v) => [v.color, v.colorHex]));

  const handleAddToCart = () => {
    if (!selectedSize) { toast.error("Please select a size"); return; }
    addToCart({
      productId: product.id, productName: product.name, productImage: product.images[0].url,
      productSlug: product.slug, size: selectedSize, color: selectedColor,
      colorHex: colorHexMap[selectedColor] || "#111111", quantity, price: product.salePrice, mrp: product.mrp,
    });
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlistToggle = () => {
    if (isWishlisted) { removeFromWishlist(product.id); toast("Removed from wishlist"); }
    else { addToWishlist({ productId: product.id, productName: product.name, productImage: product.images[0].url, productSlug: product.slug, price: product.salePrice, mrp: product.mrp, addedAt: new Date().toISOString() }); toast("Added to wishlist ❤️"); }
  };

  return (
    <StoreLayout>
      {/* Breadcrumb */}
      <div className="bg-[#FAFAFA] border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-3">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500">
            <Link href="/" className="hover:text-[#111111] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href={`/category/${product.categorySlug}`} className="hover:text-[#111111] transition-colors">{product.category}</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#111111] font-medium truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="relative aspect-square bg-[#F5F5F5] rounded-xl overflow-hidden">
              <Image src={product.images[selectedImage].url} alt={product.name} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button key={img.id} onClick={() => setSelectedImage(i)} className={cn("w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors", selectedImage === i ? "border-[#D4AF37]" : "border-gray-200 hover:border-gray-400")}>
                    <Image src={img.url} alt={img.alt} width={80} height={80} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{product.category}</p>
            <h1 className="font-[var(--font-poppins)] text-2xl lg:text-3xl font-bold text-[#111111] mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={cn("w-4 h-4", i < Math.floor(product.rating) ? "fill-[#D4AF37] text-[#D4AF37]" : "text-gray-200")} />
                ))}
              </div>
              <span className="text-sm text-gray-500">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
              <span className="text-3xl font-bold text-[#111111]">{formatPrice(product.salePrice)}</span>
              {product.mrp > product.salePrice && (
                <>
                  <span className="text-lg text-gray-400 line-through">{formatPrice(product.mrp)}</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded">{discount}% OFF</span>
                </>
              )}
            </div>

            {/* Color Selection */}
            {availableColors.length > 1 && (
              <div className="mb-5">
                <p className="text-sm font-semibold text-[#111111] mb-2">Color: <span className="font-normal text-gray-500">{selectedColor}</span></p>
                <div className="flex gap-2">
                  {availableColors.map((color) => (
                    <button key={color} onClick={() => { setSelectedColor(color); setSelectedSize(""); }}
                      className={cn("w-10 h-10 rounded-full border-2 transition-all", selectedColor === color ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/30" : "border-gray-200 hover:border-gray-400")}
                      style={{ backgroundColor: colorHexMap[color] }} aria-label={`Select ${color}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            <div className="mb-5">
              <p className="text-sm font-semibold text-[#111111] mb-2">Size:</p>
              <div className="flex flex-wrap gap-2">
                {availableSizes.map((size) => (
                  <button key={size} onClick={() => setSelectedSize(size)}
                    className={cn("min-w-[44px] h-11 px-4 rounded-lg border text-sm font-medium transition-all",
                      selectedSize === size ? "border-[#111111] bg-[#111111] text-white" : "border-gray-200 hover:border-[#111111] text-gray-700"
                    )}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-[#111111] mb-2">Quantity:</p>
              <div className="flex items-center border border-gray-200 rounded-lg w-fit">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-50" aria-label="Decrease quantity"><Minus className="w-4 h-4" /></button>
                <span className="px-4 text-sm font-medium tabular-nums min-w-[40px] text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-gray-50" aria-label="Increase quantity"><Plus className="w-4 h-4" /></button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-6">
              <button onClick={handleAddToCart} className="flex-1 py-3.5 bg-[#111111] text-white font-bold uppercase tracking-wider rounded-lg hover:bg-black transition-colors text-sm">
                Add to Cart
              </button>
              <Link href="/checkout" onClick={handleAddToCart} className="flex-1 py-3.5 bg-[#D4AF37] text-[#111111] font-bold uppercase tracking-wider rounded-lg hover:bg-[#A88724] transition-colors text-sm text-center">
                Buy Now
              </Link>
              <button onClick={handleWishlistToggle} className={cn("w-12 flex items-center justify-center border rounded-lg transition-colors", isWishlisted ? "border-red-200 bg-red-50" : "border-gray-200 hover:border-[#111111]")} aria-label="Add to wishlist">
                <Heart className={cn("w-5 h-5", isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600")} />
              </button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-3 p-4 bg-[#FAFAFA] rounded-xl">
              {[
                { icon: Truck, text: "Free shipping above ₹999" },
                { icon: RotateCcw, text: "Easy 7-day returns" },
                { icon: CreditCard, text: "COD available" },
                { icon: ShieldCheck, text: "Quality checked" },
              ].map((b) => (
                <div key={b.text} className="flex items-center gap-2">
                  <b.icon className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                  <span className="text-xs text-gray-600">{b.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mt-12 lg:mt-16">
          <div className="flex border-b border-gray-200 gap-8 mb-6">
            {(["description", "specifications", "shipping"] as const).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={cn("py-3 text-sm font-medium capitalize transition-colors border-b-2 -mb-px",
                  activeTab === tab ? "text-[#111111] border-[#D4AF37]" : "text-gray-400 border-transparent hover:text-gray-600"
                )}>
                {tab === "shipping" ? "Shipping & Returns" : tab}
              </button>
            ))}
          </div>
          <div className="text-sm text-gray-600 leading-relaxed max-w-3xl">
            {activeTab === "description" && <p>{product.description}</p>}
            {activeTab === "specifications" && (
              <div className="space-y-2">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="flex gap-4 py-2 border-b border-gray-50">
                    <span className="font-medium text-[#111111] w-32">{key}</span>
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "shipping" && (
              <div className="space-y-3">
                <p>✅ Free shipping on orders above ₹999</p>
                <p>🚚 Standard delivery: 5-7 business days</p>
                <p>↩️ Easy 7-day return policy — no questions asked</p>
                <p>💵 Cash on Delivery available across India</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-[var(--font-poppins)] text-2xl font-bold text-[#111111] mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {relatedProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 lg:hidden z-40">
        <div className="flex gap-3">
          <button onClick={handleAddToCart} className="flex-1 py-3 bg-[#111111] text-white font-bold text-sm uppercase rounded-lg">Add to Cart</button>
          <button onClick={handleAddToCart} className="flex-1 py-3 bg-[#D4AF37] text-[#111111] font-bold text-sm uppercase rounded-lg">Buy Now</button>
        </div>
      </div>
    </StoreLayout>
  );
}
