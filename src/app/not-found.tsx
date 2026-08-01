import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-[var(--font-poppins)] text-8xl font-black text-[#D4AF37] mb-4">
          404
        </h1>
        <h2 className="text-2xl font-bold text-[#111111] mb-3">
          Page Not Found
        </h2>
        <p className="text-gray-500 text-sm mb-8 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#111111] text-white px-8 py-3 text-sm font-bold uppercase tracking-wider rounded-lg hover:bg-black transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
