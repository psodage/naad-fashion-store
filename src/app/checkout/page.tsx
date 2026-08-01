"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, MapPin, Truck, CreditCard, ClipboardList } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addressSchema, type AddressInput } from "@/lib/validations";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

const STEPS = [
  { id: 1, label: "Address", icon: MapPin },
  { id: 2, label: "Delivery", icon: Truck },
  { id: 3, label: "Payment", icon: CreditCard },
  { id: 4, label: "Review", icon: ClipboardList },
];

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [mounted, setMounted] = useState(false);
  const { items, getSubtotal, getShipping, getTotal } = useCartStore();

  useEffect(() => { setMounted(true); }, []);

  const { register, handleSubmit, formState: { errors } } = useForm<AddressInput>({
    resolver: zodResolver(addressSchema),
    defaultValues: { type: "home" },
  });

  const onAddressSubmit = () => { setStep(2); };

  if (!mounted) return <div className="min-h-screen bg-[#FAFAFA]" />;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <Link href="/shop" className="text-[#D4AF37] font-medium">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Image src="/images/logo.png" alt="नाद" width={100} height={50} className="h-10 w-auto" />
          </Link>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Check className="w-4 h-4 text-green-500" />
            Secure Checkout
          </div>
        </div>
      </header>

      {/* Steps */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <button onClick={() => s.id < step && setStep(s.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  step >= s.id ? "bg-[#111111] text-white" : "bg-gray-200 text-gray-500"
                } ${s.id < step ? "cursor-pointer" : ""}`}>
                <s.icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < STEPS.length - 1 && <div className={`w-8 h-0.5 mx-1 ${step > s.id ? "bg-[#111111]" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100">
            {step === 1 && (
              <form onSubmit={handleSubmit(onAddressSubmit)} className="space-y-4">
                <h2 className="text-lg font-bold mb-4">Shipping Address</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
                    <input {...register("fullName")} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]" />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Mobile Number</label>
                    <input {...register("phone")} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]" />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Address Line 1</label>
                  <input {...register("addressLine1")} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]" />
                  {errors.addressLine1 && <p className="text-xs text-red-500 mt-1">{errors.addressLine1.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Address Line 2 (Optional)</label>
                  <input {...register("addressLine2")} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">City</label>
                    <input {...register("city")} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]" />
                    {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city.message}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">State</label>
                    <input {...register("state")} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]" />
                    {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state.message}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Pincode</label>
                    <input {...register("pincode")} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]" />
                    {errors.pincode && <p className="text-xs text-red-500 mt-1">{errors.pincode.message}</p>}
                  </div>
                </div>
                <button type="submit" className="w-full py-3 bg-[#111111] text-white font-bold text-sm uppercase rounded-lg hover:bg-black">Continue to Delivery</button>
              </form>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-lg font-bold mb-4">Delivery Options</h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border border-[#111111] rounded-lg cursor-pointer bg-gray-50">
                    <input type="radio" name="delivery" defaultChecked className="w-4 h-4 text-[#D4AF37]" />
                    <div>
                      <p className="text-sm font-medium">Standard Delivery (5-7 days)</p>
                      <p className="text-xs text-gray-500">{getShipping() === 0 ? "FREE" : `₹${getShipping()}`}</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer">
                    <input type="radio" name="delivery" className="w-4 h-4 text-[#D4AF37]" />
                    <div>
                      <p className="text-sm font-medium">Express Delivery (2-3 days)</p>
                      <p className="text-xs text-gray-500">₹149</p>
                    </div>
                  </label>
                </div>
                <button onClick={() => setStep(3)} className="w-full mt-6 py-3 bg-[#111111] text-white font-bold text-sm uppercase rounded-lg hover:bg-black">Continue to Payment</button>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="text-lg font-bold mb-4">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { value: "cod", label: "Cash on Delivery", desc: "Pay when you receive your order" },
                    { value: "upi", label: "UPI", desc: "Google Pay, PhonePe, Paytm" },
                    { value: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay" },
                  ].map((method) => (
                    <label key={method.value} className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${paymentMethod === method.value ? "border-[#111111] bg-gray-50" : "border-gray-200"}`}>
                      <input type="radio" name="payment" value={method.value} checked={paymentMethod === method.value} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4 text-[#D4AF37]" />
                      <div>
                        <p className="text-sm font-medium">{method.label}</p>
                        <p className="text-xs text-gray-500">{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
                <button onClick={() => setStep(4)} className="w-full mt-6 py-3 bg-[#111111] text-white font-bold text-sm uppercase rounded-lg hover:bg-black">Review Order</button>
              </div>
            )}

            {step === 4 && (
              <div>
                <h2 className="text-lg font-bold mb-4">Review Order</h2>
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.size}`} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                      <Image src={item.productImage} alt={item.productName} width={56} height={56} className="w-14 h-14 object-cover rounded" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.productName}</p>
                        <p className="text-xs text-gray-500">Size: {item.size} • Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                <button onClick={() => { toast.success("Order placed successfully! 🎉"); }} className="w-full py-3.5 bg-[#D4AF37] text-[#111111] font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-[#A88724]">
                  Place Order — {formatPrice(getTotal())}
                </button>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 h-fit">
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{formatPrice(getSubtotal())}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{getShipping() === 0 ? <span className="text-green-600">FREE</span> : formatPrice(getShipping())}</span></div>
              <div className="border-t pt-3 flex justify-between font-bold text-base"><span>Total</span><span>{formatPrice(getTotal())}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
