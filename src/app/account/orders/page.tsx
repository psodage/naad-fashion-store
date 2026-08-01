import Link from "next/link";
import type { Metadata } from "next";
import { Package, ChevronRight } from "lucide-react";
import StoreLayout from "@/components/layout/store-layout";

export const metadata: Metadata = { title: "My Orders" };

const mockOrders = [
  {
    id: "ORD-2026-1234",
    date: "July 15, 2026",
    total: 2498,
    status: "Delivered",
    statusColor: "text-green-600 bg-green-50",
    items: [
      { name: "Premium High-Top Sneaker", size: "9", qty: 1, image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=100&h=100&fit=crop" },
      { name: "Classic Street Sneaker", size: "8", qty: 1, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop" },
    ],
    timeline: [
      { label: "Order Placed", date: "Jul 15", done: true },
      { label: "Confirmed", date: "Jul 15", done: true },
      { label: "Packed", date: "Jul 16", done: true },
      { label: "Shipped", date: "Jul 17", done: true },
      { label: "Delivered", date: "Jul 20", done: true },
    ],
  },
  {
    id: "ORD-2026-1235",
    date: "July 20, 2026",
    total: 1799,
    status: "Shipped",
    statusColor: "text-blue-600 bg-blue-50",
    items: [
      { name: "Urban Runner Sneaker", size: "10", qty: 1, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop" },
    ],
    timeline: [
      { label: "Order Placed", date: "Jul 20", done: true },
      { label: "Confirmed", date: "Jul 20", done: true },
      { label: "Packed", date: "Jul 21", done: true },
      { label: "Shipped", date: "Jul 22", done: true },
      { label: "Out for Delivery", date: "", done: false },
      { label: "Delivered", date: "", done: false },
    ],
  },
];

export default function OrdersPage() {
  return (
    <StoreLayout>
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/account" className="hover:text-[#111111]">Account</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#111111] font-medium">Orders</span>
        </div>

        <h1 className="font-[var(--font-poppins)] text-2xl lg:text-3xl font-bold text-[#111111] mb-8">My Orders</h1>

        <div className="space-y-6">
          {mockOrders.map((order) => (
            <div key={order.id} className="border border-gray-100 rounded-xl overflow-hidden">
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[#FAFAFA] border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Order ID</p>
                    <p className="text-sm font-semibold">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="text-sm">{order.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total</p>
                    <p className="text-sm font-bold">₹{order.total.toLocaleString()}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${order.statusColor}`}>{order.status}</span>
              </div>

              {/* Items */}
              <div className="p-4">
                <div className="space-y-3 mb-6">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-gray-500">Size: {item.size} • Qty: {item.qty}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Timeline */}
                <div className="flex items-center gap-1 overflow-x-auto pb-2">
                  {order.timeline.map((step, i) => (
                    <div key={i} className="flex items-center">
                      <div className="flex flex-col items-center min-w-[80px]">
                        <div className={`w-3 h-3 rounded-full ${step.done ? "bg-[#D4AF37]" : "bg-gray-200"}`} />
                        <p className={`text-[10px] mt-1 text-center ${step.done ? "text-[#111111] font-medium" : "text-gray-400"}`}>{step.label}</p>
                        {step.date && <p className="text-[9px] text-gray-400">{step.date}</p>}
                      </div>
                      {i < order.timeline.length - 1 && (
                        <div className={`w-8 h-0.5 -mt-4 ${step.done ? "bg-[#D4AF37]" : "bg-gray-200"}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {mockOrders.length === 0 && (
          <div className="text-center py-20">
            <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-semibold text-gray-400 mb-2">No orders yet</h2>
            <Link href="/shop" className="text-[#D4AF37] font-medium">Start Shopping</Link>
          </div>
        )}
      </div>
    </StoreLayout>
  );
}
