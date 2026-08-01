"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-[var(--font-poppins)] text-8xl font-black text-red-500 mb-4">
          500
        </h1>
        <h2 className="text-2xl font-bold text-[#111111] mb-3">
          Something went wrong
        </h2>
        <p className="text-gray-500 text-sm mb-8 max-w-md">
          We encountered an unexpected error. Please try again.
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-[#111111] text-white text-sm font-bold uppercase rounded-lg hover:bg-black transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-6 py-3 border border-gray-200 text-[#111111] text-sm font-bold uppercase rounded-lg hover:bg-white transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
