"use client";

import { Truck, CreditCard, RotateCcw, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: CreditCard,
    title: "Cash on Delivery",
    description: "Pay when you receive",
  },
  {
    icon: Truck,
    title: "Fast Shipping",
    description: "Quick delivery pan India",
  },
  {
    icon: RotateCcw,
    title: "Easy 7-Day Returns",
    description: "Hassle-free returns",
  },
  {
    icon: ShieldCheck,
    title: "Quality Checked",
    description: "Premium quality assured",
  },
];

export function TrustStrip() {
  return (
    <section className="py-8 lg:py-10 border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-[#D4AF37]/30 transition-colors"
            >
              <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-[#D4AF37]/10">
                <benefit.icon className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#111111]">
                  {benefit.title}
                </p>
                <p className="text-xs text-gray-500">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
