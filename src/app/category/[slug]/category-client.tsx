"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import StoreLayout from "@/components/layout/store-layout";
import { ProductCard } from "@/components/products/product-card";
import type { Category, Product } from "@/types";

interface CategoryPageClientProps {
  category: Category;
  products: Product[];
}

export function CategoryPageClient({ category, products }: CategoryPageClientProps) {
  return (
    <StoreLayout>
      {/* Breadcrumb */}
      <div className="bg-[#FAFAFA] border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-3">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500">
            <Link href="/" className="hover:text-[#111111] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/shop" className="hover:text-[#111111] transition-colors">Shop</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#111111] font-medium">{category.name}</span>
          </nav>
        </div>
      </div>

      {/* Category Hero */}
      <div className="bg-[#050505] text-white py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 text-center">
          <h1 className="font-[var(--font-poppins)] text-3xl lg:text-4xl font-bold mb-3">
            {category.name}
          </h1>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            {category.description}
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <p className="text-sm text-gray-500 mb-6">
          {products.length} product{products.length !== 1 ? "s" : ""} found
        </p>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl font-semibold text-gray-400 mb-2">No products yet</p>
            <p className="text-sm text-gray-400">Check back soon for new arrivals!</p>
          </div>
        )}
      </div>
    </StoreLayout>
  );
}
