import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin - Customers" };
export default function AdminCustomersPage() {
  const customers = [
    { name: "Rahul Verma", email: "rahul@example.com", orders: 5, spent: "₹7,495", joined: "Jan 2026" },
    { name: "Priya Sharma", email: "priya@example.com", orders: 3, spent: "₹4,297", joined: "Feb 2026" },
    { name: "Aditya Singh", email: "aditya@example.com", orders: 8, spent: "₹12,392", joined: "Dec 2025" },
    { name: "Sneha Desai", email: "sneha@example.com", orders: 2, spent: "₹2,098", joined: "Mar 2026" },
    { name: "Karan Mehta", email: "karan@example.com", orders: 4, spent: "₹5,996", joined: "Jan 2026" },
  ];
  return (
    <div>
      <h1 className="font-[var(--font-poppins)] text-2xl font-bold mb-6">Customers</h1>
      <div className="bg-white rounded-xl border border-gray-100 overflow-x-auto">
        <table className="w-full">
          <thead><tr className="text-left text-xs font-semibold text-gray-500 uppercase border-b">
            <th className="px-4 py-3">Customer</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Orders</th><th className="px-4 py-3">Total Spent</th><th className="px-4 py-3">Joined</th>
          </tr></thead>
          <tbody>{customers.map((c) => (
            <tr key={c.email} className="border-b last:border-0 hover:bg-gray-50">
              <td className="px-4 py-3 text-sm font-medium">{c.name}</td><td className="px-4 py-3 text-sm text-gray-500">{c.email}</td>
              <td className="px-4 py-3 text-sm">{c.orders}</td><td className="px-4 py-3 text-sm font-semibold">{c.spent}</td><td className="px-4 py-3 text-sm text-gray-500">{c.joined}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
