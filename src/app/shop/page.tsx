"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import StoreLayout from "@/components/layout/store-layout";
import { ProductCard } from "@/components/products/product-card";
import { products } from "@/data/mock-products";
import { categories } from "@/data/mock-categories";
import { SORT_OPTIONS } from "@/lib/constants";
import type { SortOption } from "@/types";

export default function ShopPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.categorySlug));
    }
    result = result.filter(
      (p) => p.salePrice >= priceRange[0] && p.salePrice <= priceRange[1]
    );
    switch (sortBy) {
      case "newest": result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
      case "price-low-high": result.sort((a, b) => a.salePrice - b.salePrice); break;
      case "price-high-low": result.sort((a, b) => b.salePrice - a.salePrice); break;
      case "best-rated": result.sort((a, b) => b.rating - a.rating); break;
      case "biggest-discount": result.sort((a, b) => (b.mrp - b.salePrice) / b.mrp - (a.mrp - a.salePrice) / a.mrp); break;
    }
    return result;
  }, [selectedCategories, sortBy, priceRange]);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  return (
    <StoreLayout>
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-[var(--font-poppins)] text-3xl font-bold text-[#111111] mb-2">
            Shop All
          </h1>
          <p className="text-gray-500 text-sm">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-[#111111] mb-3 uppercase tracking-wider">
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.slug)}
                        onChange={() => toggleCategory(cat.slug)}
                        className="w-4 h-4 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37]"
                      />
                      <span className="text-sm text-gray-600 group-hover:text-[#111111] transition-colors">
                        {cat.name} ({cat.productCount})
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111111] mb-3 uppercase tracking-wider">
                  Price Range
                </h3>
                <div className="space-y-2">
                  {[
                    [0, 500], [500, 1000], [1000, 1500], [1500, 2000], [2000, 5000],
                  ].map(([min, max]) => (
                    <label key={`${min}-${max}`} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="price"
                        checked={priceRange[0] === min && priceRange[1] === max}
                        onChange={() => setPriceRange([min, max])}
                        className="w-4 h-4 border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37]"
                      />
                      <span className="text-sm text-gray-600 group-hover:text-[#111111] transition-colors">
                        ₹{min} – ₹{max}
                      </span>
                    </label>
                  ))}
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange[0] === 0 && priceRange[1] === 5000}
                      onChange={() => setPriceRange([0, 5000])}
                      className="w-4 h-4 border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37]"
                    />
                    <span className="text-sm text-gray-600 group-hover:text-[#111111] transition-colors">
                      All Prices
                    </span>
                  </label>
                </div>
              </div>

              {selectedCategories.length > 0 && (
                <button
                  onClick={() => { setSelectedCategories([]); setPriceRange([0, 5000]); }}
                  className="text-sm text-[#D4AF37] hover:text-[#A88724] font-medium transition-colors"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort & Filter Bar */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:border-[#111111] transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {selectedCategories.length > 0 && (
                  <span className="bg-[#D4AF37] text-[#111111] text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                    {selectedCategories.length}
                  </span>
                )}
              </button>

              <div className="relative ml-auto">
                <button
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:border-[#111111] transition-colors"
                >
                  Sort: {SORT_OPTIONS.find((o) => o.value === sortBy)?.label}
                  <ChevronDown className="w-4 h-4" />
                </button>
                <AnimatePresence>
                  {isSortOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[200px] z-20"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => { setSortBy(option.value as SortOption); setIsSortOpen(false); }}
                          className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                            sortBy === option.value ? "text-[#D4AF37] font-medium bg-[#D4AF37]/5" : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl font-semibold text-gray-400 mb-2">No products found</p>
                <p className="text-sm text-gray-400 mb-4">Try adjusting your filters</p>
                <button
                  onClick={() => { setSelectedCategories([]); setPriceRange([0, 5000]); }}
                  className="text-sm text-[#D4AF37] hover:text-[#A88724] font-medium"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-[60]" onClick={() => setIsFilterOpen(false)} />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.3 }} className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-[70] flex flex-col">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="font-semibold text-[#111111]">Filters</h3>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold mb-3">Categories</h4>
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center gap-2 py-2 cursor-pointer">
                      <input type="checkbox" checked={selectedCategories.includes(cat.slug)} onChange={() => toggleCategory(cat.slug)} className="w-4 h-4 rounded border-gray-300 text-[#D4AF37]" />
                      <span className="text-sm text-gray-600">{cat.name}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-3">Price Range</h4>
                  {[[0, 500], [500, 1000], [1000, 1500], [1500, 2000], [2000, 5000]].map(([min, max]) => (
                    <label key={`m-${min}-${max}`} className="flex items-center gap-2 py-2 cursor-pointer">
                      <input type="radio" name="mobile-price" checked={priceRange[0] === min && priceRange[1] === max} onChange={() => setPriceRange([min, max])} className="w-4 h-4 border-gray-300 text-[#D4AF37]" />
                      <span className="text-sm text-gray-600">₹{min} – ₹{max}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="p-4 border-t">
                <button onClick={() => setIsFilterOpen(false)} className="w-full py-3 bg-[#111111] text-white font-semibold rounded-lg">
                  Apply Filters ({filteredProducts.length} products)
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </StoreLayout>
  );
}
