"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X, Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import StoreLayout from "@/components/layout/store-layout";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem, updateQuantity, getSubtotal, getTotalMRP, getTotalDiscount, getShipping, getTotal, getItemCount } = useCartStore();
  const { addItem: addToWishlist } = useWishlistStore();

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return <StoreLayout><div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-20 text-center"><div className="skeleton h-8 w-48 mx-auto rounded mb-4" /><div className="skeleton h-4 w-64 mx-auto rounded" /></div></StoreLayout>;

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const total = getTotal();
  const totalDiscount = getTotalDiscount();
  const itemCount = getItemCount();
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  if (items.length === 0) {
    return (
      <StoreLayout>
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-20 text-center">
          <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h1 className="font-[var(--font-poppins)] text-2xl font-bold text-[#111111] mb-2">Your cart is empty</h1>
          <p className="text-gray-500 text-sm mb-6">Looks like you haven&apos;t added anything yet.</p>
          <Link href="/shop" className="inline-flex items-center gap-2 bg-[#111111] text-white px-8 py-3 text-sm font-bold uppercase tracking-wider rounded-lg hover:bg-black transition-colors">
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
        <h1 className="font-[var(--font-poppins)] text-2xl lg:text-3xl font-bold text-[#111111] mb-2">Shopping Cart</h1>
        <p className="text-gray-500 text-sm mb-8">{itemCount} item{itemCount !== 1 ? "s" : ""} in cart</p>

        {/* Free Shipping Progress */}
        {subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD && (
          <div className="mb-6 p-4 bg-[#FAFAFA] rounded-xl">
            <p className="text-sm text-gray-600 mb-2">Add <span className="font-bold text-[#D4AF37]">{formatPrice(freeShippingRemaining)}</span> more to unlock <span className="font-bold">FREE SHIPPING</span></p>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#D4AF37] rounded-full transition-all" style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }} />
            </div>
          </div>
        )}
        {subtotal >= FREE_SHIPPING_THRESHOLD && (
          <div className="mb-6 p-3 bg-green-50 border border-green-200 rounded-xl text-center">
            <p className="text-sm text-green-700 font-medium">🎉 You&apos;ve unlocked FREE SHIPPING!</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <motion.div key={`${item.productId}-${item.size}-${item.color}`} layout className="flex gap-4 p-4 border border-gray-100 rounded-xl">
                <Link href={`/product/${item.productSlug}`} className="w-24 h-24 sm:w-28 sm:h-28 bg-[#F5F5F5] rounded-lg overflow-hidden flex-shrink-0">
                  <Image src={item.productImage} alt={item.productName} width={112} height={112} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link href={`/product/${item.productSlug}`} className="text-sm font-semibold text-[#111111] hover:text-[#D4AF37] line-clamp-1">{item.productName}</Link>
                      <p className="text-xs text-gray-500 mt-0.5">Size: {item.size} • Color: {item.color}</p>
                    </div>
                    <button onClick={() => { removeItem(item.productId, item.size, item.color); toast("Removed from cart"); }} className="p-1.5 hover:bg-gray-100 rounded-full" aria-label="Remove item">
                      <X className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                  <div className="flex items-end justify-between mt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)} className="p-2 hover:bg-gray-50" aria-label="Decrease"><Minus className="w-3 h-3" /></button>
                      <span className="px-3 text-sm font-medium tabular-nums">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)} className="p-2 hover:bg-gray-50" aria-label="Increase"><Plus className="w-3 h-3" /></button>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#111111]">{formatPrice(item.price * item.quantity)}</p>
                      {item.mrp > item.price && <p className="text-xs text-gray-400 line-through">{formatPrice(item.mrp * item.quantity)}</p>}
                    </div>
                  </div>
                  <button onClick={() => { addToWishlist({ productId: item.productId, productName: item.productName, productImage: item.productImage, productSlug: item.productSlug, price: item.price, mrp: item.mrp, addedAt: new Date().toISOString() }); removeItem(item.productId, item.size, item.color); toast("Moved to wishlist ❤️"); }} className="flex items-center gap-1 text-xs text-gray-400 hover:text-[#D4AF37] mt-2 transition-colors">
                    <Heart className="w-3 h-3" /> Move to Wishlist
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-6 border border-gray-100 rounded-xl bg-[#FAFAFA]">
              <h3 className="font-semibold text-[#111111] mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal ({itemCount} items)</span><span>{formatPrice(subtotal)}</span></div>
                {totalDiscount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatPrice(totalDiscount)}</span></div>}
                <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{shipping === 0 ? <span className="text-green-600 font-medium">FREE</span> : formatPrice(shipping)}</span></div>
                <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-base"><span>Total</span><span>{formatPrice(total)}</span></div>
              </div>
              <Link href="/checkout" className="w-full mt-6 py-3.5 bg-[#111111] text-white font-bold uppercase tracking-wider rounded-lg hover:bg-black transition-colors text-sm text-center block">
                Proceed to Checkout
              </Link>
              <Link href="/shop" className="w-full mt-3 py-3 border border-gray-200 text-[#111111] font-medium rounded-lg hover:bg-white transition-colors text-sm text-center block">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
