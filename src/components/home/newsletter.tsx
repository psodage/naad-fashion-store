"use client";

import { Send } from "lucide-react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterSchema, type NewsletterInput } from "@/lib/validations";
import { toast } from "sonner";

export function Newsletter() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterInput) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    toast.success("Welcome to the नाद community! 🎉");
    reset();
    console.log("Newsletter subscription:", data.email);
  };

  return (
    <section className="bg-[#050505] py-16 lg:py-20" id="contact">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto text-center"
        >
          <h2 className="font-[var(--font-poppins)] text-2xl lg:text-3xl font-bold text-white mb-3">
            Join the नाद Community
          </h2>
          <p className="text-gray-400 text-sm mb-8">
            Get exclusive offers, new arrivals, and style updates delivered to
            your inbox.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex gap-2 max-w-md mx-auto"
          >
            <div className="flex-1">
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                aria-label="Email address"
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1 text-left">
                  {errors.email.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-[#D4AF37] text-[#111111] font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-[#A88724] transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Subscribe</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
