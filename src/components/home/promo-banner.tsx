"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function PromoBanner() {
  return (
    <section className="py-6">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-[#111111] rounded-2xl overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center justify-center text-center py-16 lg:py-20 px-6">
            <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              PREMIUM FASHION
            </p>
            <h2 className="font-[var(--font-poppins)] text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4">
              Your Style. Your Statement.
            </h2>
            <p className="text-gray-400 text-sm mb-8 max-w-md">
              Express yourself with our premium collection of footwear and streetwear.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#111111] px-8 py-3.5 text-sm font-bold uppercase tracking-wider rounded-lg hover:bg-[#A88724] transition-colors group"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full translate-x-1/3 translate-y-1/3" />
        </motion.div>
      </div>
    </section>
  );
}
