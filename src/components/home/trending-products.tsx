"use client";

import { motion } from "framer-motion";
import { ProductCard } from "@/components/products/product-card";
import { getTrendingProducts } from "@/data/mock-products";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function TrendingProducts() {
  const products = getTrendingProducts();

  return (
    <section className="py-12 lg:py-16 bg-[#FAFAFA]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <h2 className="font-[var(--font-poppins)] text-2xl lg:text-3xl font-bold text-[#111111] mb-1">
              Trending Now
            </h2>
            <p className="text-gray-500 text-sm">
              Most wanted styles this season
            </p>
          </div>
          <Link
            href="/shop?sort=featured"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#D4AF37] transition-colors"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.slice(0, 5).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/shop?sort=featured"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#D4AF37] transition-colors"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
