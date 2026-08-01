import type { Metadata } from "next";
import { Plus, Search, MoreVertical } from "lucide-react";

export const metadata: Metadata = { title: "Admin - Products" };

const mockProducts = [
  { id: "1", name: "Premium High-Top Sneaker", category: "Sneakers", price: "₹1,499", stock: 45, status: "Active" },
  { id: "2", name: "Urban Runner Sneaker", category: "Sneakers", price: "₹1,799", stock: 32, status: "Active" },
  { id: "3", name: "Classic Street Sneaker", category: "Sneakers", price: "₹999", stock: 0, status: "Out of Stock" },
  { id: "4", name: "Everyday Comfort Clog", category: "Crocs", price: "₹999", stock: 56, status: "Active" },
  { id: "5", name: "Oversized Streetwear Tee", category: "T-Shirts", price: "₹599", stock: 78, status: "Active" },
  { id: "6", name: "Premium Casual Shoe", category: "Shoes", price: "₹1,299", stock: 23, status: "Active" },
];

export default function AdminProductsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-[var(--font-poppins)] text-2xl font-bold">Products</h1>
        <button className="flex items-center gap-2 bg-[#111111] text-white px-4 py-2.5 text-sm font-medium rounded-lg hover:bg-black">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="p-4 border-b flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-lg px-3">
            <Search className="w-4 h-4 text-gray-400" />
            <input placeholder="Search products..." className="bg-transparent py-2 text-sm outline-none flex-1" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="text-left text-xs font-semibold text-gray-500 uppercase border-b">
              <th className="px-4 py-3">Product</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Stock</th><th className="px-4 py-3">Status</th><th className="px-4 py-3"></th>
            </tr></thead>
            <tbody>
              {mockProducts.map((p) => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{p.category}</td>
                  <td className="px-4 py-3 text-sm font-semibold">{p.price}</td>
                  <td className="px-4 py-3 text-sm">{p.stock}</td>
                  <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${p.status === "Active" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>{p.status}</span></td>
                  <td className="px-4 py-3"><button className="p-1 hover:bg-gray-100 rounded"><MoreVertical className="w-4 h-4 text-gray-400" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
