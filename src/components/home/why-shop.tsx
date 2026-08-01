"use client";

import { ShieldCheck, BadgeDollarSign, Truck, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Quality Checked",
    description: "Every product undergoes strict quality checks before shipping to ensure you receive the best.",
  },
  {
    icon: BadgeDollarSign,
    title: "Affordable Pricing",
    description: "Premium fashion doesn't have to break the bank. Get the best styles at the best prices.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick and reliable shipping across India. Free delivery on orders above ₹999.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Not satisfied? Easy 7-day return policy. No questions asked.",
  },
];

export function WhyShop() {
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
            Why Shop With Us
          </h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            We&apos;re committed to giving you the best shopping experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="text-center p-6 rounded-xl border border-gray-100 hover:border-[#D4AF37]/30 hover:shadow-sm transition-all"
            >
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-[#111111]">
                <reason.icon className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <h3 className="font-semibold text-[#111111] mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
