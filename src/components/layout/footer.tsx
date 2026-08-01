import Link from "next/link";
import Image from "next/image";
import { Camera, Share2, Play, MessageCircle } from "lucide-react";
import { FOOTER_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-[#050505] text-white">
      {/* Main Footer */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Image
              src="/images/logo.png"
              alt="नाद - The Fashion Store"
              width={140}
              height={70}
              className="h-16 w-auto object-contain brightness-0 invert mb-4"
            />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              Premium Looks. Affordable Prices.
              <br />
              Step into style with नाद.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/naad.thefashionstore"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                aria-label="Instagram"
              >
                <Camera className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                aria-label="Facebook"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                aria-label="YouTube"
              >
                <Play className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Shop
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Help
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.help.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              About
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.about.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} नाद The Fashion Store. All Rights Reserved.
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span className="px-2 py-1 border border-gray-700 rounded text-[10px] font-bold tracking-wider">
                VISA
              </span>
              <span className="px-2 py-1 border border-gray-700 rounded text-[10px] font-bold tracking-wider">
                MASTERCARD
              </span>
              <span className="px-2 py-1 border border-gray-700 rounded text-[10px] font-bold tracking-wider">
                UPI
              </span>
              <span className="px-2 py-1 border border-gray-700 rounded text-[10px] font-bold tracking-wider">
                COD
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
