import { Package, ShoppingCart, Users, IndianRupee, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin Dashboard" };

const stats = [
  { label: "Total Revenue", value: "₹2,45,890", change: "+12.5%", up: true, icon: IndianRupee },
  { label: "Total Orders", value: "342", change: "+8.2%", up: true, icon: ShoppingCart },
  { label: "Total Products", value: "89", change: "+3", up: true, icon: Package },
  { label: "Total Customers", value: "1,247", change: "+15.3%", up: true, icon: Users },
];

const recentOrders = [
  { id: "ORD-2026-1240", customer: "Rahul Verma", total: "₹1,499", status: "Delivered", color: "text-green-600 bg-green-50" },
  { id: "ORD-2026-1239", customer: "Priya Sharma", total: "₹2,798", status: "Shipped", color: "text-blue-600 bg-blue-50" },
  { id: "ORD-2026-1238", customer: "Aditya Singh", total: "₹999", status: "Processing", color: "text-yellow-600 bg-yellow-50" },
  { id: "ORD-2026-1237", customer: "Sneha Desai", total: "₹1,799", status: "Delivered", color: "text-green-600 bg-green-50" },
  { id: "ORD-2026-1236", customer: "Karan Mehta", total: "₹3,497", status: "Pending", color: "text-gray-600 bg-gray-100" },
];

const topProducts = [
  { name: "Premium High-Top Sneaker", sold: 128, revenue: "₹1,91,872" },
  { name: "Classic Street Sneaker", sold: 96, revenue: "₹95,904" },
  { name: "Oversized Streetwear Tee", sold: 85, revenue: "₹50,915" },
  { name: "Everyday Comfort Clog", sold: 72, revenue: "₹71,928" },
  { name: "Urban Runner Sneaker", sold: 64, revenue: "₹1,15,136" },
];

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="font-[var(--font-poppins)] text-2xl font-bold text-[#111111] mb-6">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-5 rounded-xl border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#D4AF37]/10">
                <stat.icon className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <span className={`flex items-center gap-0.5 text-xs font-semibold ${stat.up ? "text-green-600" : "text-red-600"}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-[#111111]">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#111111]">Recent Orders</h2>
            <span className="text-xs text-[#D4AF37] font-medium cursor-pointer">View All</span>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium">{order.id}</p>
                  <p className="text-xs text-gray-500">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{order.total}</p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${order.color}`}>{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#111111] flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#D4AF37]" /> Top Products
            </h2>
          </div>
          <div className="space-y-3">
            {topProducts.map((product, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-gray-400 w-5">#{i + 1}</span>
                  <p className="text-sm font-medium">{product.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{product.revenue}</p>
                  <p className="text-xs text-gray-500">{product.sold} sold</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
