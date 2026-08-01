import Link from "next/link";
import type { Metadata } from "next";
import { User, Package, Heart, MapPin, Settings, LogOut } from "lucide-react";
import StoreLayout from "@/components/layout/store-layout";

export const metadata: Metadata = { title: "My Account" };

const sections = [
  { icon: User, label: "Profile", desc: "Manage your personal information", href: "#" },
  { icon: Package, label: "Orders", desc: "Track and manage your orders", href: "/account/orders" },
  { icon: Heart, label: "Wishlist", desc: "View your saved items", href: "/wishlist" },
  { icon: MapPin, label: "Addresses", desc: "Manage shipping addresses", href: "#" },
  { icon: Settings, label: "Settings", desc: "Account preferences", href: "#" },
];

export default function AccountPage() {
  return (
    <StoreLayout>
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
        <h1 className="font-[var(--font-poppins)] text-2xl lg:text-3xl font-bold text-[#111111] mb-2">My Account</h1>
        <p className="text-gray-500 text-sm mb-8">Welcome back!</p>

        {/* Profile Card */}
        <div className="bg-[#050505] text-white rounded-2xl p-6 mb-8 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#D4AF37] flex items-center justify-center text-[#111111] font-bold text-xl">N</div>
          <div>
            <p className="font-semibold text-lg">Naad Customer</p>
            <p className="text-gray-400 text-sm">customer@example.com</p>
          </div>
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((section) => (
            <Link key={section.label} href={section.href} className="flex items-center gap-4 p-5 border border-gray-100 rounded-xl hover:border-[#D4AF37]/30 hover:shadow-sm transition-all">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#F5F5F5]">
                <section.icon className="w-5 h-5 text-[#111111]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#111111]">{section.label}</p>
                <p className="text-xs text-gray-500">{section.desc}</p>
              </div>
            </Link>
          ))}
          <button className="flex items-center gap-4 p-5 border border-gray-100 rounded-xl hover:border-red-200 hover:bg-red-50/50 transition-all text-left">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-50">
              <LogOut className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-red-600">Logout</p>
              <p className="text-xs text-gray-500">Sign out of your account</p>
            </div>
          </button>
        </div>
      </div>
    </StoreLayout>
  );
}
