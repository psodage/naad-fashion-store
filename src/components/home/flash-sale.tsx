"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;
      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
}

export function FlashSale() {
  // Set sale end to 3 days from now
  const [saleEnd] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    d.setHours(d.getHours() + 8);
    return d;
  });

  const { days, hours, minutes, seconds } = useCountdown(saleEnd);

  const timeBlocks = [
    { value: days, label: "DAYS" },
    { value: hours, label: "HOURS" },
    { value: minutes, label: "MINUTES" },
    { value: seconds, label: "SECONDS" },
  ];

  return (
    <section className="py-6">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#050505] rounded-2xl overflow-hidden"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-6 md:px-10 py-8 md:py-6">
            {/* Left */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-[#D4AF37] rounded-full">
                <Zap className="w-5 h-5 text-[#111111]" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg lg:text-xl uppercase tracking-wider">
                  Flash Sale
                </h3>
                <p className="text-gray-400 text-xs">Limited Time Offer</p>
              </div>
            </div>

            {/* Countdown */}
            <div className="flex items-center gap-3">
              {timeBlocks.map((block, i) => (
                <div key={block.label} className="flex items-center gap-3">
                  <div className="text-center">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[52px]">
                      <span className="text-white font-bold text-xl lg:text-2xl tabular-nums">
                        {String(block.value).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-gray-500 text-[9px] font-medium mt-1 tracking-wider">
                      {block.label}
                    </p>
                  </div>
                  {i < timeBlocks.length - 1 && (
                    <span className="text-[#D4AF37] text-xl font-bold mb-4">:</span>
                  )}
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/shop?sort=biggest-discount"
              className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#111111] px-6 py-3 text-sm font-bold uppercase tracking-wider rounded-lg hover:bg-[#A88724] transition-colors group"
            >
              Shop Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
