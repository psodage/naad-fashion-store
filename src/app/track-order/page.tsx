"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { trackOrderSchema, type TrackOrderInput } from "@/lib/validations";
import StoreLayout from "@/components/layout/store-layout";
import { Package, Search } from "lucide-react";

export default function TrackOrderPage() {
  const [showResult, setShowResult] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<TrackOrderInput>({
    resolver: zodResolver(trackOrderSchema),
  });

  const onSubmit = () => { setShowResult(true); };

  const timeline = [
    { label: "Order Placed", date: "Jul 20, 2026", time: "2:30 PM", done: true },
    { label: "Confirmed", date: "Jul 20, 2026", time: "2:45 PM", done: true },
    { label: "Packed", date: "Jul 21, 2026", time: "10:00 AM", done: true },
    { label: "Shipped", date: "Jul 22, 2026", time: "8:30 AM", done: true },
    { label: "Out for Delivery", date: "", time: "", done: false },
    { label: "Delivered", date: "", time: "", done: false },
  ];

  return (
    <StoreLayout>
      <div className="max-w-xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <Package className="w-12 h-12 mx-auto text-[#D4AF37] mb-3" />
          <h1 className="font-[var(--font-poppins)] text-2xl font-bold text-[#111111] mb-2">Track Your Order</h1>
          <p className="text-gray-500 text-sm">Enter your order ID and mobile number</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mb-8">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Order ID</label>
            <input {...register("orderId")} placeholder="e.g., ORD-2026-1234" className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]" />
            {errors.orderId && <p className="text-xs text-red-500 mt-1">{errors.orderId.message}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Mobile Number</label>
            <input {...register("mobile")} placeholder="10-digit mobile number" className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]" />
            {errors.mobile && <p className="text-xs text-red-500 mt-1">{errors.mobile.message}</p>}
          </div>
          <button type="submit" className="w-full py-3 bg-[#111111] text-white font-bold text-sm uppercase rounded-lg hover:bg-black flex items-center justify-center gap-2">
            <Search className="w-4 h-4" /> Track Order
          </button>
        </form>

        {showResult && (
          <div className="border border-gray-100 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-gray-500">Order ID</p>
                <p className="font-semibold">ORD-2026-1235</p>
              </div>
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-600">Shipped</span>
            </div>
            <div className="space-y-4">
              {timeline.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full ${step.done ? "bg-[#D4AF37]" : "bg-gray-200"}`} />
                    {i < timeline.length - 1 && <div className={`w-0.5 flex-1 ${step.done ? "bg-[#D4AF37]" : "bg-gray-200"}`} />}
                  </div>
                  <div className="pb-4">
                    <p className={`text-sm font-medium ${step.done ? "text-[#111111]" : "text-gray-400"}`}>{step.label}</p>
                    {step.date && <p className="text-xs text-gray-500">{step.date} at {step.time}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </StoreLayout>
  );
}
