import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin - Orders" };

const mockOrders = [
  { id: "ORD-2026-1240", customer: "Rahul Verma", items: 2, total: "₹2,498", date: "Jul 22", status: "Processing", color: "bg-yellow-50 text-yellow-600" },
  { id: "ORD-2026-1239", customer: "Priya Sharma", items: 1, total: "₹1,799", date: "Jul 21", status: "Shipped", color: "bg-blue-50 text-blue-600" },
  { id: "ORD-2026-1238", customer: "Aditya Singh", items: 3, total: "₹3,297", date: "Jul 20", status: "Delivered", color: "bg-green-50 text-green-600" },
  { id: "ORD-2026-1237", customer: "Karan Mehta", items: 1, total: "₹999", date: "Jul 19", status: "Delivered", color: "bg-green-50 text-green-600" },
  { id: "ORD-2026-1236", customer: "Sneha Desai", items: 2, total: "₹2,098", date: "Jul 18", status: "Cancelled", color: "bg-red-50 text-red-600" },
];

export default function AdminOrdersPage() {
  return (
    <div>
      <h1 className="font-[var(--font-poppins)] text-2xl font-bold mb-6">Orders</h1>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="text-left text-xs font-semibold text-gray-500 uppercase border-b">
              <th className="px-4 py-3">Order ID</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Items</th><th className="px-4 py-3">Total</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Status</th>
            </tr></thead>
            <tbody>
              {mockOrders.map((o) => (
                <tr key={o.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-semibold">{o.id}</td>
                  <td className="px-4 py-3 text-sm">{o.customer}</td>
                  <td className="px-4 py-3 text-sm">{o.items}</td>
                  <td className="px-4 py-3 text-sm font-semibold">{o.total}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{o.date}</td>
                  <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${o.color}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
