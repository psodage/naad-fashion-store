"use client";

import Image from "next/image";
import { Camera, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const instagramImages = [
  "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
];

export function InstagramGallery() {
  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-[var(--font-poppins)] text-2xl lg:text-3xl font-bold text-[#111111] mb-1">
            Follow The नाद Style
          </h2>
          <p className="text-gray-500 text-sm">
            @naad.thefashionstore
          </p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
          {instagramImages.map((url, i) => (
            <motion.a
              key={i}
              href="https://instagram.com/naad.thefashionstore"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative aspect-square rounded-lg overflow-hidden"
            >
              <Image
                src={url}
                alt={`Style inspiration ${i + 1}`}
                fill
                sizes="(max-width: 768px) 33vw, 16vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                  <Camera className="w-5 h-5 text-white" />
                  <ExternalLink className="w-4 h-4 text-white" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
