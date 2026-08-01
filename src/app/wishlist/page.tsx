"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, X, ArrowRight } from "lucide-react";
import StoreLayout from "@/components/layout/store-layout";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return <StoreLayout><div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-20 text-center"><div className="skeleton h-8 w-48 mx-auto rounded" /></div></StoreLayout>;

  if (items.length === 0) {
    return (
      <StoreLayout>
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-20 text-center">
          <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h1 className="font-[var(--font-poppins)] text-2xl font-bold text-[#111111] mb-2">Your wishlist is empty</h1>
          <p className="text-gray-500 text-sm mb-6">Save your favorite items here</p>
          <Link href="/shop" className="inline-flex items-center gap-2 bg-[#111111] text-white px-8 py-3 text-sm font-bold uppercase rounded-lg hover:bg-black">
            Browse Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
        <h1 className="font-[var(--font-poppins)] text-2xl lg:text-3xl font-bold text-[#111111] mb-2">My Wishlist</h1>
        <p className="text-gray-500 text-sm mb-8">{items.length} item{items.length !== 1 ? "s" : ""} saved</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {items.map((item) => (
            <div key={item.productId} className="bg-white rounded-xl border border-gray-100 overflow-hidden group">
              <div className="relative aspect-square bg-[#F5F5F5]">
                <Link href={`/product/${item.productSlug}`}>
                  <Image src={item.productImage} alt={item.productName} fill className="object-cover" sizes="(max-width: 640px) 50vw, 25vw" />
                </Link>
                <button onClick={() => { removeItem(item.productId); toast("Removed from wishlist"); }} className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:bg-red-50" aria-label="Remove"><X className="w-4 h-4 text-gray-500" /></button>
              </div>
              <div className="p-3">
                <Link href={`/product/${item.productSlug}`} className="text-sm font-medium text-[#111111] line-clamp-1 hover:text-[#D4AF37]">{item.productName}</Link>
                <div className="flex items-center gap-2 mt-1 mb-3">
                  <span className="text-sm font-bold">{formatPrice(item.price)}</span>
                  {item.mrp > item.price && <span className="text-xs text-gray-400 line-through">{formatPrice(item.mrp)}</span>}
                </div>
                <button onClick={() => { addToCart({ productId: item.productId, productName: item.productName, productImage: item.productImage, productSlug: item.productSlug, size: "8", color: "Black", colorHex: "#111111", quantity: 1, price: item.price, mrp: item.mrp }); removeItem(item.productId); toast.success("Moved to cart!"); }}
                  className="w-full py-2 bg-[#111111] text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 hover:bg-black">
                  <ShoppingBag className="w-3.5 h-3.5" /> Move to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </StoreLayout>
  );
}
