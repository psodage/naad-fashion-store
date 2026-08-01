"use client";

import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/validations";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordInput) => {
    await new Promise((r) => setTimeout(r, 500));
    console.log("Forgot password:", data);
    toast.success("Password reset link sent to your email!");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
        <div className="text-center mb-8">
          <Link href="/"><Image src="/images/logo.png" alt="नाद" width={120} height={60} className="h-14 w-auto mx-auto mb-4" /></Link>
          <h1 className="font-[var(--font-poppins)] text-2xl font-bold text-[#111111]">Forgot Password</h1>
          <p className="text-sm text-gray-500 mt-1">Enter your email to receive a reset link</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
            <input type="email" {...register("email")} className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]" placeholder="you@example.com" />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full py-3 bg-[#111111] text-white font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-black transition-colors disabled:opacity-50">Send Reset Link</button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          Remember your password? <Link href="/login" className="text-[#D4AF37] hover:text-[#A88724] font-medium">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
