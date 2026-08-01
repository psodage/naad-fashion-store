import type { Metadata } from "next";
export const metadata: Metadata = { title: "Admin - Inventory" };
export default function Page() { return <div><h1 className="font-[var(--font-poppins)] text-2xl font-bold mb-6">Inventory</h1><div className="bg-white rounded-xl border border-gray-100 p-8 text-center text-gray-400"><p>Inventory management will be connected to the backend.</p></div></div>; }
