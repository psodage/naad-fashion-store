import type { Metadata } from "next";
import { poppins, inter } from "@/lib/fonts";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "नाद - The Fashion Store | Premium Fashion. Affordable Prices.",
    template: "%s | नाद - The Fashion Store",
  },
  description:
    "Discover premium fashion footwear and streetwear at affordable prices. Shop sneakers, shoes, crocs, sandals, and t-shirts at नाद - The Fashion Store. Step Into Style.",
  keywords: [
    "fashion",
    "sneakers",
    "shoes",
    "crocs",
    "sandals",
    "t-shirts",
    "affordable fashion",
    "premium fashion",
    "streetwear",
    "India",
  ],
  openGraph: {
    title: "नाद - The Fashion Store",
    description:
      "Premium Fashion. Affordable Prices. Shop sneakers, shoes, crocs, sandals, and t-shirts.",
    type: "website",
    locale: "en_IN",
    siteName: "नाद - The Fashion Store",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111111]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
