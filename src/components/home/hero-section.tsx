"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative bg-[#050505] text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[500px] lg:min-h-[600px] py-12 lg:py-0">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-[#D4AF37] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4"
            >
              PREMIUM QUALITY | AFFORDABLE PRICES
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-[var(--font-poppins)] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[0.95] mb-6"
            >
              STEP INTO{" "}
              <span className="text-[#D4AF37]">STYLE</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="text-gray-300 text-sm sm:text-base max-w-md leading-relaxed mb-8"
            >
              Discover premium fashion footwear and streetwear designed for your
              everyday style. Looks. Comfort. Quality.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#111111] px-7 py-3.5 text-sm font-bold uppercase tracking-wider rounded-lg hover:bg-[#A88724] transition-colors group"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider rounded-lg hover:bg-white/10 transition-colors"
              >
                Explore Collection
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-lg"
            >
              <Image
                src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop"
                alt="Premium sneaker - Step Into Style"
                width={800}
                height={800}
                priority
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </motion.div>

            {/* Decorative glow */}
            <div className="absolute inset-0 bg-gradient-radial from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>

      {/* Background gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D4AF37]/5 to-transparent pointer-events-none" />
    </section>
  );
}
