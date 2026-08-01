"use client";

import { Star, ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { testimonials } from "@/data/mock-reviews";

export function CustomerReviews() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const next = () => {
    setStartIndex((prev) =>
      prev + visibleCount >= testimonials.length ? 0 : prev + 1
    );
  };

  const prev = () => {
    setStartIndex((prev) =>
      prev <= 0 ? Math.max(0, testimonials.length - visibleCount) : prev - 1
    );
  };

  const visibleTestimonials = testimonials.slice(
    startIndex,
    startIndex + visibleCount
  );

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-[var(--font-poppins)] text-2xl lg:text-3xl font-bold text-[#111111] mb-2">
            What Our Customers Say
          </h2>
          <p className="text-gray-500 text-sm">
            Real reviews from real customers
          </p>
        </motion.div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl border border-gray-100 bg-white"
              >
                <div className="flex items-center gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={`w-4 h-4 ${
                        j < review.rating
                          ? "fill-[#D4AF37] text-[#D4AF37]"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center text-white text-xs font-bold">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#D4AF37] flex items-center gap-1">
                      <BadgeCheck className="w-3 h-3" />
                      Verified Purchase
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Nav Arrows */}
          <button
            onClick={prev}
            className="absolute -left-4 top-1/2 -translate-y-1/2 hidden lg:flex w-10 h-10 items-center justify-center bg-white border border-gray-200 rounded-full shadow-sm hover:border-[#D4AF37] transition-colors"
            aria-label="Previous reviews"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={next}
            className="absolute -right-4 top-1/2 -translate-y-1/2 hidden lg:flex w-10 h-10 items-center justify-center bg-white border border-gray-200 rounded-full shadow-sm hover:border-[#D4AF37] transition-colors"
            aria-label="Next reviews"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
